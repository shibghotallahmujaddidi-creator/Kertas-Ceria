.class public Lid/kertasceria/Tugas;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private final a:Landroid/app/Activity;
.field private final k:I

.method public constructor <init>(Landroid/app/Activity;I)V
    .registers 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lid/kertasceria/Tugas;->a:Landroid/app/Activity;
    iput p2, p0, Lid/kertasceria/Tugas;->k:I
    return-void
.end method

.method private lepas()V
    .registers 2
    :a
    iget-object v0, p0, Lid/kertasceria/Tugas;->a:Landroid/app/Activity;
    invoke-virtual {v0}, Landroid/app/Activity;->stopLockTask()V
    :b
    .catch Ljava/lang/Exception; {:a .. :b} :c
    return-void
    :c
    move-exception v0
    return-void
.end method

.method public run()V
    .registers 5
    iget-object v0, p0, Lid/kertasceria/Tugas;->a:Landroid/app/Activity;
    iget v1, p0, Lid/kertasceria/Tugas;->k:I
    :a
    if-nez v1, :bukan_kunci
    invoke-virtual {v0}, Landroid/app/Activity;->startLockTask()V
    return-void
    :bukan_kunci
    invoke-direct {p0}, Lid/kertasceria/Tugas;->lepas()V
    const/4 v2, 0x2
    if-ne v1, v2, :bukan_keluar
    invoke-virtual {v0}, Landroid/app/Activity;->finishAndRemoveTask()V
    return-void
    :bukan_keluar
    const/4 v2, 0x3
    if-ne v1, v2, :selesai
    new-instance v2, Landroid/content/Intent;
    const-string v3, "android.settings.SECURITY_SETTINGS"
    invoke-direct {v2, v3}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V
    invoke-virtual {v0, v2}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :selesai
    return-void
    :b
    .catch Ljava/lang/Exception; {:a .. :b} :c
    :c
    move-exception v0
    return-void
.end method
