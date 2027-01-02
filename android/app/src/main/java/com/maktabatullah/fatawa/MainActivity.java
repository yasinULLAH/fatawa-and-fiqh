package com.maktabatullah.fatawa;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;

import java.io.PrintWriter;
import java.io.StringWriter;

public class MainActivity extends Activity {

    private static final String TAG = "Maktabatullah";
    private static final int FILE_CHOOSER_REQUEST_CODE = 1001;
    private static final int AUDIO_PERMISSION_REQUEST_CODE = 1002;

    private WebView webView;
    private FrameLayout rootLayout;
    private WebViewAssetLoader assetLoader;
    private ValueCallback<Uri[]> filePathCallback;
    private PermissionRequest pendingPermissionRequest;
    private View errorOverlay;
    private TextView errorDetailsView;
    private String lastErrorMessage = "";
    private boolean showingLoadError = false;
    private int coldStartRetries = 0;
    private final Handler uiHandler = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            initApp();
        } catch (Throwable t) {
            Log.e(TAG, "Startup failed", t);
            showStartupError(t);
        }
    }

    private void initApp() {
        rootLayout = new FrameLayout(this);
        rootLayout.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));
        rootLayout.setBackgroundColor(Color.parseColor("#F3F6F4"));

        webView = new WebView(this);
        webView.setLayoutParams(new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));
        webView.setBackgroundColor(Color.parseColor("#F3F6F4"));
        rootLayout.addView(webView);

        setContentView(rootLayout);

        if (!BuildConfig.IS_LIVE) {
            assetLoader = new WebViewAssetLoader.Builder()
                    .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                    .build();
        }

        configureWebView();

        rootLayout.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override
            public WindowInsets onApplyWindowInsets(View view, WindowInsets insets) {
                applySafeInsets(insets);
                return insets;
            }
        });

        rootLayout.post(new Runnable() {
            @Override
            public void run() {
                hideSystemBars();
            }
        });

        applyCacheModeForNetwork();
        webView.loadUrl(getFlavorStartUrl());
    }

    private String getFlavorStartUrl() {
        return BuildConfig.START_URL;
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void configureWebView() {
        try {
            WebSettings settings = webView.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setDomStorageEnabled(true);
            settings.setDatabaseEnabled(true);
            settings.setMediaPlaybackRequiresUserGesture(false);
            settings.setCacheMode(WebSettings.LOAD_DEFAULT);
            settings.setJavaScriptCanOpenWindowsAutomatically(true);
            settings.setSupportMultipleWindows(false);
            settings.setAllowFileAccess(false);
            settings.setAllowFileAccessFromFileURLs(false);
            settings.setAllowUniversalAccessFromFileURLs(false);
            settings.setUseWideViewPort(true);
            settings.setLoadWithOverviewMode(true);
            settings.setBuiltInZoomControls(false);
            settings.setDisplayZoomControls(false);
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        } catch (Throwable t) {
            Log.e(TAG, "WebView settings failed", t);
        }

        try {
            CookieManager cookieManager = CookieManager.getInstance();
            cookieManager.setAcceptCookie(true);
            cookieManager.setAcceptThirdPartyCookies(webView, true);
        } catch (Throwable t) {
            Log.e(TAG, "Cookie configuration failed", t);
        }

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                try {
                    if (assetLoader != null && request != null && request.getUrl() != null) {
                        WebResourceResponse response = assetLoader.shouldInterceptRequest(request.getUrl());
                        if (response != null) {
                            return response;
                        }
                    }
                } catch (Throwable ignored) {
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) {
                    return false;
                }
                return handleNavigation(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url == null) {
                    return false;
                }
                try {
                    return handleNavigation(Uri.parse(url));
                } catch (Throwable ignored) {
                    return false;
                }
            }

            @Override
            public void onPageStarted(WebView view, String url, android.graphics.Bitmap favicon) {
                super.onPageStarted(view, url, favicon);
                if (url != null && url.startsWith(getFlavorStartUrl())) {
                    hideLoadError();
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                hideSystemBars();
                if (!showingLoadError && url != null && !url.startsWith("data:") && !url.startsWith("about:")) {
                    coldStartRetries = 0;
                    if (BuildConfig.IS_LIVE && isNetworkAvailable()) {
                        try {
                            view.getSettings().setCacheMode(WebSettings.LOAD_DEFAULT);
                        } catch (Throwable ignored) {
                        }
                    }
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    int code = error != null ? error.getErrorCode() : -1;
                    String description = error != null ? String.valueOf(error.getDescription()) : "Unknown network error";
                    String url = request.getUrl() != null ? request.getUrl().toString() : "";
                    if (BuildConfig.IS_LIVE && coldStartRetries < 2 && isRecoverableNetworkError(code)) {
                        coldStartRetries++;
                        try {
                            view.getSettings().setCacheMode(WebSettings.LOAD_CACHE_ELSE_NETWORK);
                        } catch (Throwable ignored) {
                        }
                        long delay = coldStartRetries == 1 ? 350L : 900L;
                        uiHandler.postDelayed(new Runnable() {
                            @Override
                            public void run() {
                                if (webView != null) {
                                    hideLoadError();
                                    webView.loadUrl(getFlavorStartUrl());
                                }
                            }
                        }, delay);
                        return;
                    }
                    showLoadError(description, url);
                }
            }

            @Override
            public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse errorResponse) {
                if (request != null && request.isForMainFrame() && errorResponse != null
                        && errorResponse.getStatusCode() >= 400) {
                    String url = request.getUrl() != null ? request.getUrl().toString() : "";
                    showLoadError("HTTP " + errorResponse.getStatusCode(), url);
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                try {
                    boolean wantsAudio = false;
                    for (String resource : request.getResources()) {
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) {
                            wantsAudio = true;
                        }
                    }
                    if (!wantsAudio) {
                        request.deny();
                        return;
                    }
                    if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                        request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                    } else {
                        pendingPermissionRequest = request;
                        requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, AUDIO_PERMISSION_REQUEST_CODE);
                    }
                } catch (Throwable t) {
                    try {
                        request.deny();
                    } catch (Throwable ignored) {
                    }
                }
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                    intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    startActivityForResult(Intent.createChooser(intent, "Select file"), FILE_CHOOSER_REQUEST_CODE);
                } catch (Throwable t) {
                    filePathCallback = null;
                    return false;
                }
                return true;
            }

            @Override
            public void onConsoleMessage(String message, int lineNumber, String sourceID) {
                Log.d(TAG, message + " (" + sourceID + ":" + lineNumber + ")");
            }
        });
    }

    private boolean handleNavigation(Uri uri) {
        try {
            String scheme = uri.getScheme();
            if (scheme == null) {
                return false;
            }
            if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme)) {
                if (isInternalHost(uri.getHost())) {
                    return false;
                }
                openExternal(uri);
                return true;
            }
            if ("file".equalsIgnoreCase(scheme) || "content".equalsIgnoreCase(scheme)
                    || "about".equalsIgnoreCase(scheme) || "javascript".equalsIgnoreCase(scheme)
                    || "blob".equalsIgnoreCase(scheme) || "data".equalsIgnoreCase(scheme)) {
                return false;
            }
            openExternal(uri);
            return true;
        } catch (Throwable ignored) {
            return false;
        }
    }

    private boolean isInternalHost(String host) {
        if (host == null) {
            return false;
        }
        if (BuildConfig.IS_LIVE) {
            return "yasinullah.github.io".equalsIgnoreCase(host);
        }
        return "appassets.androidplatform.net".equalsIgnoreCase(host);
    }

    private void openExternal(Uri uri) {
        try {
            Intent intent;
            if ("intent".equalsIgnoreCase(uri.getScheme())) {
                intent = Intent.parseUri(uri.toString(), Intent.URI_INTENT_SCHEME);
            } else {
                intent = new Intent(Intent.ACTION_VIEW, uri);
            }
            startActivity(intent);
        } catch (Throwable ignored) {
        }
    }

    private void applySafeInsets(WindowInsets insets) {
        try {
            if (rootLayout == null || insets == null) {
                return;
            }
            int imeBottom = 0;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                imeBottom = insets.getInsets(WindowInsets.Type.ime()).bottom;
            } else {
                int systemBottom = insets.getSystemWindowInsetBottom();
                int keyboardThreshold = Math.round(120 * getResources().getDisplayMetrics().density);
                if (systemBottom > keyboardThreshold) {
                    imeBottom = systemBottom;
                }
            }
            rootLayout.setPadding(0, 0, 0, Math.max(0, imeBottom));
        } catch (Throwable ignored) {
        }
    }

    @SuppressLint("ObsoleteSdkInt")
    private void hideSystemBars() {
        try {
            Window window = getWindow();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                WindowManager.LayoutParams layoutParams = window.getAttributes();
                layoutParams.layoutInDisplayCutoutMode =
                        WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                window.setAttributes(layoutParams);
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                window.setDecorFitsSystemWindows(false);
                WindowInsetsController controller = window.getInsetsController();
                if (controller != null) {
                    controller.setSystemBarsBehavior(
                            WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                    controller.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                }
            } else {
                window.getDecorView().setSystemUiVisibility(
                        View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                                | View.SYSTEM_UI_FLAG_FULLSCREEN
                                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
            }
        } catch (Throwable ignored) {
        }
    }

    private void showLoadError(String description, String url) {
        try {
            if (showingLoadError) {
                lastErrorMessage = description + " | " + url;
                if (errorDetailsView != null) {
                    errorDetailsView.setText(lastErrorMessage);
                }
                return;
            }
            showingLoadError = true;
            lastErrorMessage = description + (url.isEmpty() ? "" : " | " + url);

            LinearLayout panel = new LinearLayout(this);
            panel.setOrientation(LinearLayout.VERTICAL);
            panel.setGravity(Gravity.CENTER);
            panel.setPadding(dp(28), dp(32), dp(28), dp(32));
            panel.setBackgroundColor(Color.parseColor("#FFFDF7"));

            TextView title = new TextView(this);
            title.setTextColor(Color.parseColor("#065F38"));
            title.setTextSize(24);
            title.setTypeface(Typeface.DEFAULT_BOLD);
            title.setGravity(Gravity.CENTER);
            title.setText(BuildConfig.IS_LIVE ? "No Internet Connection" : "Could Not Load App");
            panel.addView(title);

            TextView message = new TextView(this);
            message.setTextColor(Color.parseColor("#22332B"));
            message.setTextSize(16);
            message.setGravity(Gravity.CENTER);
            message.setPadding(0, dp(16), 0, dp(16));
            message.setText(BuildConfig.IS_LIVE
                    ? "This app needs internet for the first launch. Connect to the internet and tap Retry. After the first successful load, the app works offline."
                    : "The bundled app could not be loaded. Tap Retry. If this keeps happening, reinstall the APK.");
            panel.addView(message);

            errorDetailsView = new TextView(this);
            errorDetailsView.setTextColor(Color.parseColor("#6B4A2B"));
            errorDetailsView.setTextSize(12);
            errorDetailsView.setTypeface(Typeface.MONOSPACE);
            errorDetailsView.setTextIsSelectable(true);
            errorDetailsView.setText(lastErrorMessage);
            errorDetailsView.setPadding(dp(12), dp(10), dp(12), dp(10));
            panel.addView(errorDetailsView);

            LinearLayout buttons = new LinearLayout(this);
            buttons.setOrientation(LinearLayout.HORIZONTAL);
            buttons.setGravity(Gravity.CENTER);
            buttons.setPadding(0, dp(20), 0, 0);

            Button retry = new Button(this);
            retry.setText("Retry");
            retry.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    hideLoadError();
                    if (webView != null) {
                        coldStartRetries = 0;
                        applyCacheModeForNetwork();
                        webView.loadUrl(getFlavorStartUrl());
                    }
                }
            });
            buttons.addView(retry);

            Button copy = new Button(this);
            copy.setText("Copy Error");
            copy.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    copyToClipboard(lastErrorMessage);
                }
            });
            LinearLayout.LayoutParams copyParams = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            copyParams.setMargins(dp(12), 0, 0, 0);
            buttons.addView(copy, copyParams);

            panel.addView(buttons);

            errorOverlay = panel;
            rootLayout.addView(errorOverlay, new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT));
            errorOverlay.bringToFront();
        } catch (Throwable t) {
            Log.e(TAG, "Could not show load error", t);
        }
    }

    private void hideLoadError() {
        showingLoadError = false;
        if (errorOverlay != null && rootLayout != null) {
            rootLayout.removeView(errorOverlay);
        }
        errorOverlay = null;
        errorDetailsView = null;
    }

    private void showStartupError(Throwable throwable) {
        try {
            StringWriter writer = new StringWriter();
            throwable.printStackTrace(new PrintWriter(writer));
            final String details = writer.toString();

            LinearLayout panel = new LinearLayout(this);
            panel.setOrientation(LinearLayout.VERTICAL);
            panel.setPadding(dp(22), dp(28), dp(22), dp(22));
            panel.setBackgroundColor(Color.parseColor("#FFFDF7"));

            TextView title = new TextView(this);
            title.setText("Startup Error");
            title.setTextSize(24);
            title.setTextColor(Color.parseColor("#9B1C1C"));
            title.setTypeface(Typeface.DEFAULT_BOLD);
            title.setGravity(Gravity.CENTER);
            panel.addView(title);

            TextView hint = new TextView(this);
            hint.setText("Maktabatullah could not start on this device. Tap Copy Error and send the details to the developer.");
            hint.setTextSize(15);
            hint.setTextColor(Color.parseColor("#22332B"));
            hint.setGravity(Gravity.CENTER);
            hint.setPadding(0, dp(12), 0, dp(12));
            panel.addView(hint);

            TextView detailsView = new TextView(this);
            detailsView.setText(details);
            detailsView.setTextSize(11);
            detailsView.setTypeface(Typeface.MONOSPACE);
            detailsView.setTextIsSelectable(true);
            detailsView.setTextColor(Color.parseColor("#3B2A1A"));

            ScrollView scrollView = new ScrollView(this);
            scrollView.addView(detailsView);
            LinearLayout.LayoutParams scrollParams = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f);
            panel.addView(scrollView, scrollParams);

            LinearLayout buttons = new LinearLayout(this);
            buttons.setOrientation(LinearLayout.HORIZONTAL);
            buttons.setGravity(Gravity.CENTER);
            buttons.setPadding(0, dp(16), 0, 0);

            Button copy = new Button(this);
            copy.setText("Copy Error");
            copy.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    copyToClipboard(details);
                }
            });
            buttons.addView(copy);

            Button restart = new Button(this);
            restart.setText("Restart");
            restart.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View view) {
                    recreate();
                }
            });
            LinearLayout.LayoutParams restartParams = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            restartParams.setMargins(dp(12), 0, 0, 0);
            buttons.addView(restart, restartParams);

            panel.addView(buttons);
            setContentView(panel);
        } catch (Throwable ignored) {
        }
    }

    private void copyToClipboard(String text) {
        try {
            ClipboardManager clipboard = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            if (clipboard != null) {
                clipboard.setPrimaryClip(ClipData.newPlainText("Maktabatullah", text));
                Toast.makeText(this, "Error copied", Toast.LENGTH_SHORT).show();
            }
        } catch (Throwable ignored) {
        }
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != FILE_CHOOSER_REQUEST_CODE) {
            return;
        }
        if (filePathCallback == null) {
            return;
        }
        Uri[] results = null;
        try {
            if (resultCode == RESULT_OK && data != null) {
                ClipData clipData = data.getClipData();
                if (clipData != null) {
                    results = new Uri[clipData.getItemCount()];
                    for (int i = 0; i < clipData.getItemCount(); i++) {
                        results[i] = clipData.getItemAt(i).getUri();
                    }
                } else if (data.getData() != null) {
                    results = new Uri[]{data.getData()};
                }
            }
        } catch (Throwable ignored) {
        }
        filePathCallback.onReceiveValue(results);
        filePathCallback = null;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != AUDIO_PERMISSION_REQUEST_CODE || pendingPermissionRequest == null) {
            return;
        }
        try {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (granted) {
                pendingPermissionRequest.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            } else {
                pendingPermissionRequest.deny();
            }
        } catch (Throwable ignored) {
        }
        pendingPermissionRequest = null;
    }

    private boolean isNetworkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network network = cm.getActiveNetwork();
            if (network == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(network);
            return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        } catch (Throwable ignored) {
            return true;
        }
    }

    private void applyCacheModeForNetwork() {
        try {
            if (webView == null || !BuildConfig.IS_LIVE) return;
            webView.getSettings().setCacheMode(isNetworkAvailable()
                    ? WebSettings.LOAD_DEFAULT
                    : WebSettings.LOAD_CACHE_ELSE_NETWORK);
        } catch (Throwable ignored) {
        }
    }

    private boolean isRecoverableNetworkError(int code) {
        return code == WebViewClient.ERROR_HOST_LOOKUP
                || code == WebViewClient.ERROR_CONNECT
                || code == WebViewClient.ERROR_IO
                || code == WebViewClient.ERROR_TIMEOUT;
    }

    @Override
    protected void onResume() {
        super.onResume();
        applyCacheModeForNetwork();
        hideSystemBars();
    }

    @Override
    protected void onPause() {
        try {
            CookieManager.getInstance().flush();
        } catch (Throwable ignored) {
        }
        super.onPause();
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        if (rootLayout != null) {
            rootLayout.post(new Runnable() {
                @Override
                public void run() {
                    hideSystemBars();
                }
            });
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemBars();
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
            return;
        }
        super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        uiHandler.removeCallbacksAndMessages(null);
        try {
            if (webView != null) {
                webView.loadUrl("about:blank");
                webView.stopLoading();
                webView.destroy();
                webView = null;
            }
        } catch (Throwable ignored) {
        }
        super.onDestroy();
    }
}
