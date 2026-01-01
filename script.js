const form = document.getElementById('search-form');
const input = document.getElementById('word-input');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error-message');

// Listen for the form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // Prevent page reload
  const word = input.value.trim();

  // Handle empty input
  if (!word) {
    errorDiv.textContent = 'Please enter a word.';
    resultDiv.innerHTML = '';
    return;
  }

  // Clear previous messages and show loading
  errorDiv.textContent = '';
  resultDiv.innerHTML = '<p>Loading...</p>';

  try {
    // Log the URL being fetched
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    console.log("Fetching:", url);

    const response = await fetch(url);
    const data = await response.json();

    // Check if the API returned an error
    if (data.title === "No Definitions Found" || !Array.isArray(data)) {
      throw new Error('Word not found');
    }

    // Display the word data
    displayWord(data[0]);
  } catch (error) {
    console.error("Error:", error);
    errorDiv.textContent = 'Word not found or API error.';
    resultDiv.innerHTML = '';
  }
});

// Function to display the fetched word details
function displayWord(wordData) {
  const { word, phonetics, meanings } = wordData;
  const phoneticText = phonetics?.[0]?.text || 'Not available';
  const audioSrc = phonetics?.[0]?.audio || '';

  let html = `
    <h2>${word}</h2>
    <p><strong>Pronunciation:</strong> ${phoneticText}</p>
  `;

  if (audioSrc) {
    html += `<audio controls><source src="${audioSrc}" type="audio/mpeg"></audio>`;
  }

  meanings.forEach((meaning) => {
    html += `
      <h3>${meaning.partOfSpeech}</h3>
      <p><strong>Definition:</strong> ${meaning.definitions[0].definition}</p>
      <p><strong>Example:</strong> ${meaning.definitions[0].example || 'No example available.'}</p>
      <p><strong>Synonyms:</strong> ${meaning.synonyms?.join(', ') || 'None'}</p>
      <hr>
    `;
  });

  resultDiv.innerHTML = html;
}