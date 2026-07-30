async function loadImages() {
  const { data } = await supabase.from("gallery").select("*");

  const container = document.getElementById("images");
  container.innerHTML = "";

  data.forEach(item => {
    container.innerHTML += `
      <img src="${item.image_url}" width="100">
      <button onclick="deleteImage(${item.id})">حذف</button>
    `;
  });
}

loadImages();

async function addImage() {
  const url = document.getElementById("img").value;

  await supabase.from("gallery").insert([{ image_url: url }]);

  loadImages();
}

async function deleteImage(id) {
  await supabase.from("gallery").delete().eq("id", id);
  loadImages();
}