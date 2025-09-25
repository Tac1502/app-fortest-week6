import "dotenv/config";
import fetch from "node-fetch";

const fetchAllUsers = async () => {
  const endpoint = `${process.env.SUPABASE_URL}/rest/v1/usertable?select=*`;

  console.log("リクエストURL:", endpoint);

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      apikey: process.env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTPエラー！ステータス: ${response.status}\n${text}`);
  }

  const data = await response.json();
  console.log("①取得したユーザー一覧:", data);
};

fetchAllUsers();

  const fetchSelectedColumns = async () => {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/usertable?select=id,username`, {
      method: "GET",
      headers: {
        apikey: process.env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json"
      }
    });
  
    const data = await response.json();
    console.log("②選択したカラムのみ:", data);
  };
  
  fetchSelectedColumns();

   const fetchUserByName = async (username) => {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/usertable?username=eq.${username}&select=id,username`, {
      method: "GET",
      headers: {
        "apikey": process.env.SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${process.env.SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      }
    });
  
    const data = await response.json();
    console.log(`③ユーザー名「${username}」のデータ:`, data);
  };
  
  fetchUserByName("田中太郎");

  const fetchSortedUsers = async (order = "desc") => {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/usertable?select=id,username,created_at&order=created_at.${order}`, {
      method: "GET",
      headers: {
        "apikey": process.env.SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${process.env.SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      }
    });
  
    const data = await response.json();
    console.log(`④作成日時降順（${order}）のユーザー一覧:`, data);
  };
  
  fetchSortedUsers("desc"); // 降順