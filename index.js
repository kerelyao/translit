const transAlphabet = {
  "А": "A", "а": "a",
  "Б": "B", "б": "b",
  "В": "V", "в": "v",
  "Г": "G", "г": "g",
  "Д": "D", "д": "d",
  "Е": "E", "е": "e",
  "Ё": "Yo", "ё": "yo",
  "Ж": "Zh", "ж": "zh",
  "З": "Z", "з": "z",
  "И": "I", "и": "i",
  "Й": "Y", "й": "y",
  "К": "K", "к": "k",
  "Л": "L", "л": "l",
  "М": "M", "м": "m",
  "Н": "N", "н": "n",
  "О": "O", "о": "o",
  "П": "P", "п": "p",
  "Р": "R", "р": "r",
  "С": "S", "с": "s",
  "Т": "T", "т": "t",
  "У": "U", "у": "u",
  "Ф": "F", "ф": "f",
  "Х": "Kh", "х": "kh",
  "Ц": "Ts", "ц": "ts",
  "Ч": "Ch", "ч": "ch",
  "Ш": "Sh", "ш": "sh",
  "Щ": "Shch", "щ": "shch",
  "Ъ": "", "ъ": "",
  "Ы": "Y", "ы": "y",
  "Ь": "", "ь": "",
  "Э": "E", "э": "e",
  "Ю": "Yu", "ю": "yu",
  "Я": "Ya", "я": "ya"
}

const addButton = document.querySelector('#sendText');
const textInput = document.querySelector('#textInput');
let phrase = document.querySelector('.phrase')

const vocabTable = document.querySelector('.vocabTable')
const tableBody = vocabTable.querySelector('tbody')
const hidden = document.querySelector('.hidden')

// функция транслитерации
function getTranslit(str){
    const newStr = str.split('').map(ch => {
      let newCh = (transAlphabet[ch] === undefined) ? ch : transAlphabet[ch]; 
      return newCh;
    }).join('')
    return newStr
}

function updateRowNumbers() {
  const rows = tableBody.querySelectorAll('tr:not(.hidden)');
  let count = 1;

  rows.forEach(row => {
    if (row.style.display === 'none') return;
    row.querySelector('.count').textContent = count++;
  });
}

phrase.addEventListener('submit', function(event){
    event.preventDefault();
    if(textInput.value){
        const newRow = hidden.cloneNode(true);

        newRow.style.display = 'table-row';
        newRow.querySelector('.origin').textContent = (textInput.value.length > 9) ? textInput.value.slice(0,9) + '...' : textInput.value;
        newRow.querySelector('.result').textContent = (textInput.value.length > 9) ? getTranslit(textInput.value).slice(0,9) + '...' : getTranslit(textInput.value);

        if(textInput.value.length > 9){
        const tooltipRu = document.createElement('div');
        tooltipRu.className = 'tooltipRu';
        tooltipRu.innerText = textInput.value;
        tooltipRu.style.display = 'none';
        newRow.querySelector('.origin').addEventListener('mouseenter', () => {
            tooltipRu.style.display = 'block';
        })
        newRow.querySelector('.origin').addEventListener('mouseleave', () => {
            tooltipRu.style.display = 'none';
        })
        newRow.querySelector('.origin').append(tooltipRu);
        }

        if(textInput.value.length > 9){
        const tooltipEng = document.createElement('div');
        tooltipEng.className = 'tooltipEng';
        tooltipEng.innerText = getTranslit(textInput.value);
        tooltipEng.style.display = 'none';
        newRow.querySelector('.result').addEventListener('mouseenter', () => {
            tooltipEng.style.display = 'block';
        })
        newRow.querySelector('.result').addEventListener('mouseleave', () => {
            tooltipEng.style.display = 'none';
        })
        newRow.querySelector('.result').append(tooltipEng);
        }

        



        newRow.className = 'newTr';

        tableBody.appendChild(newRow);
        
        updateRowNumbers(); 

    

        // Активирую кнопки удаления
        newRow.querySelector('.deleteBtn').addEventListener('click', () => {
        newRow.remove();
        updateRowNumbers(); 
  });
    textInput.value ='';
   } 
})

const deleteAll = document.querySelector('#deleteAll');

deleteAll.addEventListener('click', () => {
    location.reload()
})