.class public Lid/kertasceria/Utama;
.super Landroid/app/Activity;
.implements Landroid/webkit/ValueCallback;

.field private web:Landroid/webkit/WebView;

.method public constructor <init>()V
    .registers 1
    invoke-direct {p0}, Landroid/app/Activity;-><init>()V
    return-void
.end method

.method protected onCreate(Landroid/os/Bundle;)V
    .registers 6
    invoke-super {p0, p1}, Landroid/app/Activity;->onCreate(Landroid/os/Bundle;)V
    invoke-virtual {p0}, Lid/kertasceria/Utama;->getWindow()Landroid/view/Window;
    move-result-object v0
    const/16 v1, 0x80
    invoke-virtual {v0, v1}, Landroid/view/Window;->addFlags(I)V
    const/4 v0, 0x3
    invoke-virtual {p0, v0}, Lid/kertasceria/Utama;->setVolumeControlStream(I)V
    new-instance v0, Landroid/webkit/WebView;
    invoke-direct {v0, p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V
    iput-object v0, p0, Lid/kertasceria/Utama;->web:Landroid/webkit/WebView;
    invoke-virtual {v0}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;
    move-result-object v1
    const/4 v2, 0x1
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V
    const/4 v2, 0x0
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setMediaPlaybackRequiresUserGesture(Z)V
    const/16 v2, 0x64
    invoke-virtual {v1, v2}, Landroid/webkit/WebSettings;->setTextZoom(I)V
    const/4 v2, 0x2
    invoke-virtual {v0, v2}, Landroid/webkit/WebView;->setOverScrollMode(I)V
    const v2, -0x36d8
    invoke-virtual {v0, v2}, Landroid/webkit/WebView;->setBackgroundColor(I)V
    const-string v2, "Droid"
    invoke-virtual {v0, p0, v2}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V
    invoke-virtual {p0, v0}, Lid/kertasceria/Utama;->setContentView(Landroid/view/View;)V
    const-string v2, "file:///android_asset/index.html"
    invoke-virtual {v0, v2}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V
    return-void
.end method

.method public onBackPressed()V
    .registers 3
    iget-object v0, p0, Lid/kertasceria/Utama;->web:Landroid/webkit/WebView;
    const-string v1, "window.kembali?kembali():false"
    invoke-virtual {v0, v1, p0}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    return-void
.end method

.method public onReceiveValue(Ljava/lang/Object;)V
    .registers 3
    const-string v0, "false"
    invoke-virtual {v0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :selesai
    invoke-virtual {p0}, Lid/kertasceria/Utama;->finish()V
    :selesai
    return-void
.end method

.method public onWindowFocusChanged(Z)V
    .registers 4
    invoke-super {p0, p1}, Landroid/app/Activity;->onWindowFocusChanged(Z)V
    if-eqz p1, :selesai
    invoke-virtual {p0}, Lid/kertasceria/Utama;->getWindow()Landroid/view/Window;
    move-result-object v0
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;
    move-result-object v0
    const/16 v1, 0x1706
    invoke-virtual {v0, v1}, Landroid/view/View;->setSystemUiVisibility(I)V
    :selesai
    return-void
.end method

.method protected onPause()V
    .registers 2
    invoke-super {p0}, Landroid/app/Activity;->onPause()V
    iget-object v0, p0, Lid/kertasceria/Utama;->web:Landroid/webkit/WebView;
    invoke-virtual {v0}, Landroid/webkit/WebView;->onPause()V
    return-void
.end method

.method protected onResume()V
    .registers 2
    invoke-super {p0}, Landroid/app/Activity;->onResume()V
    iget-object v0, p0, Lid/kertasceria/Utama;->web:Landroid/webkit/WebView;
    invoke-virtual {v0}, Landroid/webkit/WebView;->onResume()V
    return-void
.end method

.method public kunci()V
    .registers 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    new-instance v0, Lid/kertasceria/Tugas;
    const/4 v1, 0x0
    invoke-direct {v0, p0, v1}, Lid/kertasceria/Tugas;-><init>(Landroid/app/Activity;I)V
    invoke-virtual {p0, v0}, Lid/kertasceria/Utama;->runOnUiThread(Ljava/lang/Runnable;)V
    return-void
.end method

.method public lepas()V
    .registers 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    new-instance v0, Lid/kertasceria/Tugas;
    const/4 v1, 0x1
    invoke-direct {v0, p0, v1}, Lid/kertasceria/Tugas;-><init>(Landroid/app/Activity;I)V
    invoke-virtual {p0, v0}, Lid/kertasceria/Utama;->runOnUiThread(Ljava/lang/Runnable;)V
    return-void
.end method

.method public keluar()V
    .registers 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    new-instance v0, Lid/kertasceria/Tugas;
    const/4 v1, 0x2
    invoke-direct {v0, p0, v1}, Lid/kertasceria/Tugas;-><init>(Landroid/app/Activity;I)V
    invoke-virtual {p0, v0}, Lid/kertasceria/Utama;->runOnUiThread(Ljava/lang/Runnable;)V
    return-void
.end method

.method public setelan()V
    .registers 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    new-instance v0, Lid/kertasceria/Tugas;
    const/4 v1, 0x3
    invoke-direct {v0, p0, v1}, Lid/kertasceria/Tugas;-><init>(Landroid/app/Activity;I)V
    invoke-virtual {p0, v0}, Lid/kertasceria/Utama;->runOnUiThread(Ljava/lang/Runnable;)V
    return-void
.end method

.method public terkunci()Z
    .registers 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    const-string v0, "activity"
    invoke-virtual {p0, v0}, Lid/kertasceria/Utama;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;
    move-result-object v0
    check-cast v0, Landroid/app/ActivityManager;
    invoke-virtual {v0}, Landroid/app/ActivityManager;->getLockTaskModeState()I
    move-result v0
    if-eqz v0, :tidak
    const/4 v0, 0x1
    :tidak
    return v0
.end method
