
const resultsContainer = document.getElementById('resultsContent');

quizData.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'question-card';

    if (index < quizData.length - 1) {
        card.classList.add('page-break');
    }

    const questionNumber = document.createElement('span');
    questionNumber.className = 'question-number';
    questionNumber.textContent = `Domanda ${index + 1}`;

    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.textContent = item.question;

    const contentRow = document.createElement('div');
    contentRow.className = 'content-row';

    const optionsSection = document.createElement('div');
    optionsSection.className = 'options-section';

    const optionsLabel = document.createElement('div');
    optionsLabel.className = 'section-label';
    optionsLabel.textContent = 'Opzioni';
    optionsSection.appendChild(optionsLabel);

    item.options.forEach((option, i) => {
        const optionItem = document.createElement('div');
        optionItem.className = 'option-item';
        optionItem.textContent = `${String.fromCharCode(65 + i)}. ${option}`;
        optionsSection.appendChild(optionItem);
    });

    const answerSection = document.createElement('div');
    answerSection.className = 'answer-section';

    const userLabel = document.createElement('div');
    userLabel.className = 'section-label';
    userLabel.textContent = 'Ho risposto';
    answerSection.appendChild(userLabel);

    const userAnswerText = document.createElement('div');
    userAnswerText.className = 'answer-text';
    userAnswerText.textContent = item.userAnswer;
    userAnswerText.id = `answer-display-${index}`;
    answerSection.appendChild(userAnswerText);

    const editButton = document.createElement('button');
    editButton.textContent = 'Modifica';
    editButton.className = 'btn-edit';
    editButton.onclick = function() {
        enableEdit(index);
    };
    answerSection.appendChild(editButton);

    contentRow.appendChild(optionsSection);
    contentRow.appendChild(answerSection);

    card.appendChild(questionNumber);
    card.appendChild(questionText);
    card.appendChild(contentRow);

    resultsContainer.appendChild(card);
});

function enableEdit(index) {
    const displayDiv = document.getElementById(`answer-display-${index}`);
    const currentText = quizData[index].userAnswer;

    const textarea = document.createElement('textarea');
    textarea.className = 'edit-textarea';
    textarea.value = currentText;
    textarea.rows = 3;

    const saveButton = document.createElement('button');
    saveButton.textContent = 'Salva';
    saveButton.className = 'btn-save';
    saveButton.onclick = function() {
        saveEdit(index, textarea.value);
    };

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Annulla';
    cancelButton.className = 'btn-cancel';
    cancelButton.onclick = function() {
        cancelEdit(index);
    };

    const answerSection = displayDiv.parentElement;
    const editButton = answerSection.querySelector('.btn-edit');

    displayDiv.style.display = 'none';
    editButton.style.display = 'none';

    answerSection.appendChild(textarea);
    answerSection.appendChild(saveButton);
    answerSection.appendChild(cancelButton);
}

function saveEdit(index, newText) {
    quizData[index].userAnswer = newText;

    const displayDiv = document.getElementById(`answer-display-${index}`);
    displayDiv.textContent = newText;
    displayDiv.style.display = 'block';

    const answerSection = displayDiv.parentElement;
    const textarea = answerSection.querySelector('.edit-textarea');
    const saveButton = answerSection.querySelector('.btn-save');
    const cancelButton = answerSection.querySelector('.btn-cancel');
    const editButton = answerSection.querySelector('.btn-edit');

    textarea.remove();
    saveButton.remove();
    cancelButton.remove();
    editButton.style.display = 'inline-block';
}

function cancelEdit(index) {
    const displayDiv = document.getElementById(`answer-display-${index}`);
    displayDiv.style.display = 'block';

    const answerSection = displayDiv.parentElement;
    const textarea = answerSection.querySelector('.edit-textarea');
    const saveButton = answerSection.querySelector('.btn-save');
    const cancelButton = answerSection.querySelector('.btn-cancel');
    const editButton = answerSection.querySelector('.btn-edit');

    textarea.remove();
    saveButton.remove();
    cancelButton.remove();
    editButton.style.display = 'inline-block';
}