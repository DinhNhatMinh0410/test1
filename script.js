//thêm vào giỏ hàng
let gioHang = 0;

const soLuongGioHang = document.getElementById("so-luong-gio-hang");

const danhSachSanPham = document.querySelectorAll(".the-san-pham");

danhSachSanPham.forEach((sanPham) => {
  
  const nutThem = sanPham.querySelector(".them-vao-gio");
  const tonKho = sanPham.querySelector(".so-luong-kho");
  const daThem = sanPham.querySelector(".trang-thai");

  nutThem.addEventListener("click", () => {

    let soLuongKho = Number(tonKho.innerText);
    let soLuongDaThem = Number(daThem.innerText);

    if (soLuongKho > 0) {

      soLuongKho--;

      soLuongDaThem++;

      gioHang++;

      tonKho.innerText = soLuongKho;
      daThem.innerText = soLuongDaThem;
      soLuongGioHang.innerText = gioHang;
    }
    else {
      alert("Sản phẩm đã hết hàng!");
    }
  });
});

//cửa sổ giỏ hàng
const cuaSoGioHang = document.getElementById("cua-so-gio-hang");
const nutGioHang = document.querySelector(".nut-gio-hang");
const dongGioHang = document.getElementById("dong-gio-hang");

nutGioHang.addEventListener("click", () => {
  cuaSoGioHang.classList.remove("an");
});

dongGioHang.addEventListener("click", () => {
  cuaSoGioHang.classList.add("an");
});
