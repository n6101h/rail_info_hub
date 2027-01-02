// =====================================
// Rail Info Hub 共通ナビゲーション
// =====================================

async function createNavigation() {
    const nav = document.getElementById("globalNav");
    
    if (!nav) return;
    
    // ログイン状態を取得
    const { data, error } = await supabaseClient.auth.getUser();
    const user = error ? null : data.user;
    
    nav.replaceChildren();

    // メニューを追加する関数
    function addLink(text, url) {
        const link = document.createElement("a");
        
        link.href = url;
        link.textContent = text;
        
        nav.appendChild(link);
    }
    
    // 共通メニュー
    addLink("ホーム", "index.html");
    addLink("運用一覧", "operations.html");    
    addLink("編成データベース", "formations.html");  
    
    if (user) {
        // ログイン済み
        addLink("編成情報投稿", "post.html");       
        addLink("自分の投稿", "my-reports.html");    
    
        const { data: isAdmin, error: adminError } =
            await supabaseClient.rpc("is_admin");
    
        if (!adminError && isAdmin) {
            addLink("管理者画面", "admin.html");
        }
        
        const logoutButton = document.createElement("button");
        
        logoutButton.type = "button";
        logoutButton.textContent = "ログアウト";

        logoutButton.addEventListener( "click", async () => {            
                       
            const { error } = await supabaseClient.auth.signOut();
            
            if (error) {            
                alert("ログアウトに失敗しました。");                
                return;                
            }           
            
            location.href = "index.html";           
        });
        
        nav.appendChild(logoutButton);   
        
    } else {
        // 未ログイン
        addLink("ログイン・会員登録", "login.html");
    }
}

// ナビゲーション初期化
createNavigation();
