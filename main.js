// تحميل الصور
async function loadGallery() {
  const { data } = await supabase.from("gallery").select("*");

  const container = document.getElementById("gallery");
  container.innerHTML = "";

  data.forEach(item => {
    const img = document.createElement("img");
    img.src = item.image_url;
    container.appendChild(img);
  });
}

loadGallery();

// الحجز
document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;

  await supabase.from("bookings").insert([{ name, date }]);

  alert("تم الحجز");
});