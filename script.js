document.getElementById("botaoInicio").addEventListener("click", () => {
    document.getElementById("botaoInicio").style.display = "none";
    document.getElementById("conteudo").style.display = "block";
  });
  
  // Slider
  let index = 0;
  const slides = document.querySelectorAll(".slide");
  
  function mostrarSlide() {
    slides.forEach((slide, i) => {
      slide.classList.remove("ativo");
    });
    slides[index].classList.add("ativo");
    index = (index + 1) % slides.length;
  }
  setInterval(mostrarSlide, 3000);
  
  // Contador (altere a data abaixo conforme sua ocasião)
  const dataAlvo = new Date("2025-12-31T23:59:59").getTime();
  
  setInterval(() => {
    const agora = new Date().getTime();
    const distancia = dataAlvo - agora;
  
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000);
  
    document.getElementById("dias").textContent = dias.toString().padStart(2, '0');
    document.getElementById("horas").textContent = horas.toString().padStart(2, '0');
    document.getElementById("minutos").textContent = minutos.toString().padStart(2, '0');
    document.getElementById("segundos").textContent = segundos.toString().padStart(2, '0');
  }, 1000);