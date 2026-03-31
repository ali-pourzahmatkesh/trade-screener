import { google } from "googleapis";

const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  },
  scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  projectId: "trade-sync-491218", // ← مطمئن شو projectId درست هست
});



// console.log("auth", auth);
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get("symbol");
  const timeframe = searchParams.get("timeframe");

  const drive = google.drive({ version: "v3", auth });


//   const res = await drive.files.get({
//     fileId: "1GuNB5GubTUBfp2sKZkhlCHeSASlIb4wm",
//     fields: "id, name, permissions",
//   });
//   console.log("Folder info:", res.data);

  // اسم فایل
  const fileName = `${symbol}-${timeframe}.png`;
// console.log("fileName", fileName);



    // try {
    //   const folderId = "1GuNB5GubTUBfp2sKZkhlCHeSASlIb4wm"; // screenshots folder
    //   const res = await drive.files.list({
    //     q: `'${folderId}' in parents`,
    //     fields: "files(id, name)",
    //     pageSize: 5,
    //   });
    //   console.log("Files in folder:", res.data.files);
    // } catch (err) {
    //   console.error("Access error:", err.message);
    // }


    // try {
    //     const symbolFolders = [
    //       { id: '17MUuk2k6nucpo_IXVkxE1vbFOtZ8-54r', name: 'XAUUSD' },
    //       { id: '1RYptYJF5NPLzhHtxZN_D55qlOkB7ouUh', name: 'ETHUSD' },
    //     ];
    
    //     for (const folder of symbolFolders) {
    //       const res = await drive.files.list({
    //         q: `'${folder.id}' in parents`,
    //         fields: "files(id, name)",
    //       });
    
    //       console.log(`Files in folder ${folder.name}:`, res.data.files);
    
    //       // برای هر فایل، لینک مستقیم بساز
    //       res.data.files.forEach(file => {
    //         const url = `https://drive.google.com/uc?export=view&id=${file.id}&t=${Date.now()}`;
    //         console.log(file.name, "->", url);
    //       });
    //     }
    //   } catch (err) {
    //     console.error("Error listing files:", err.message);
    //   }



  try {
    // جستجو داخل Google Drive
    const res = await drive.files.list({
      q: `name='${fileName}'`,
      fields: "files(id, name, parents)",
    });
//  console.log("res", res?.data?.files)
    const file = res.data.files[0];

    if (!file) {
        console.log(`File not found: ${fileName}`);
      return new Response("Not found", { status: 404 });
    }


  const fileRes = await drive.files.get(
    { fileId: file.id, alt: "media" },
    { responseType: "stream" }
  );

  return new Response(fileRes.data, {
    headers: { "Content-Type": "image/png" },
  });


  } catch (err) {
    console.error(err);
    return new Response("Error", { status: 500 });
  }
}