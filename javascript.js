 /*const imageInput = document.getElementById('image-input');
    const addButton = document.getElementById('add-button');
    const imageContainer = document.getElementById('image-container');

    addButton.addEventListener('click', () => {
      const file = imageInput.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function (e) {

          // Cria um contêiner para cada imagem com o botão de remoção
          const imagePreviewContainer = document.createElement('div');
          imagePreviewContainer.className = 'image-preview-container';   

          const img = document.createElement('img');
          img.src = e.target.result;
          img.className = 'image-preview';
          // imageContainer.appendChild(img);
          
           // Cria o botão de remoção
          const removeButton = document.createElement('button');
          removeButton.className = 'remove-button';
          removeButton.textContent = 'X';


          // Adiciona a funcionalidade de remover a imagem
          removeButton.addEventListener('click', () => {
            imagePreviewContainer.remove();
          });


          // Adiciona a imagem e o botão de remoção no contêiner
          imagePreviewContainer.appendChild(img);
          imagePreviewContainer.appendChild(removeButton);


          // Adiciona o contêiner ao container de imagens
          imageContainer.appendChild(imagePreviewContainer);       
                    
        };
        reader.readAsDataURL(file);
        imageInput.value = ''; // Limpa o input
      } else {
        alert('Por favor, selecione uma imagem válida.');
      }
    });*/

const imageInput = document.getElementById('image-input');
const addButton = document.getElementById('add-button');
const imageContainer = document.getElementById('image-container');

// Array que armazena as imagens em base64
let imagens = JSON.parse(localStorage.getItem('galeria')) || [];

// Função para renderizar a galeria
function renderGaleria() {
  imageContainer.innerHTML = 'Imagens Adicionada(s):';

  imagens.forEach((src, index) => {
    const imagePreviewContainer = document.createElement('div');
    imagePreviewContainer.className = 'image-preview-container';

    const img = document.createElement('img');
    img.src = src;
    img.className = 'image-preview';

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-button';
    removeButton.textContent = 'X';

    removeButton.addEventListener('click', () => {
      imagens.splice(index, 1); // Remove do array
      salvarGaleria();
      renderGaleria();
    });

    imagePreviewContainer.appendChild(img);
    imagePreviewContainer.appendChild(removeButton);

    imageContainer.appendChild(imagePreviewContainer);
  });
}

// Função para salvar no localStorage
function salvarGaleria() {
  localStorage.setItem('galeria', JSON.stringify(imagens));
}

// Ao clicar no botão, adiciona imagem e atualiza localStorage
addButton.addEventListener('click', () => {
  const file = imageInput.files[0];
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = function (e) {
      imagens.push(e.target.result);
      salvarGaleria();
      renderGaleria();
    };
    reader.readAsDataURL(file);
    imageInput.value = ''; // Limpa o input
  } else {
    alert('Por favor, selecione uma imagem válida.');
  }
});

// Carrega as imagens ao abrir a página
renderGaleria();


