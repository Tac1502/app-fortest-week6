import "dotenv/config"; // `.env.local` の環境変数を読み込む
import fetch from "node-fetch"; // Node.js で fetch を使うために必要


const addUser = async (username) => {
    const url = `${process.env.SUPABASE_URL}/rest/v1/usertable`;
    const id = Math.floor(Math.random() * 10000000); // 仮の一意ID
    
    await fetch(url, {
      method: "POST",
      headers: {
        "apikey": process.env.SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${process.env.SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ id, username })
    });
  };

  const updateUser = async (id, newUsername) => {
    const url = `${process.env.SUPABASE_URL}/rest/v1/usertable?id=eq.${id}`;
  
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "apikey": process.env.SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${process.env.SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username: newUsername })
    });
  };

  const deleteUser = async (id) => {
    const url = `${process.env.SUPABASE_URL}/rest/v1/usertable?id=eq.${id}`;
  
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "apikey": process.env.SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${process.env.SUPABASE_ANON_KEY}`
      }
    });
  
    console.log(`ユーザーID ${id} を削除しました`);
  };

  deleteUser(3)
