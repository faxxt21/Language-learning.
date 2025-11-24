$(document).ready(function() {
    const dictionary = [
        { en: "always", ua: "завжди" },
        { en: "apple", ua: "яблуко" },
        { en: "sun", ua: "сонце" },
        { en: "house", ua: "будинок" },
        { en: "friend", ua: "друг" },
        { en: "water", ua: "вода" },
        { en: "book", ua: "книга" },
        { en: "tree", ua: "дерево" },
        { en: "city", ua: "місто" },
        { en: "love", ua: "кохання" },
        { en: "teacher", ua: "вчитель" },
        { en: "school", ua: "школа" },
        { en: "university", ua: "університет" },
        { en: "cat", ua: "кіт" },
        { en: "dog", ua: "собака" },
        { en: "bird", ua: "пташка" },
        { en: "PE", ua: "фізкультура" }
    ];
    let gameWords = [];
    let currentIndex = 0;
    let correct = 0;
    let wrong = 0;
    const totalWords = 17;
    function initGame() {
        currentIndex = 0;
        correct = 0;
        wrong = 0;
        $('#correct_count').text(0);
        $('#wrong_count').text(0);
        $('#translation').val('');
        $('#result').fadeOut();
        gameWords = [...dictionary].sort(() => 0.5 - Math.random()).slice(0, totalWords);
        loadCard();
    }
    function loadCard() {
        if (currentIndex < totalWords) {
            $('#current_step').text(currentIndex + 1);
            $('#total_steps').text(totalWords);
            $('#english_word').text(gameWords[currentIndex].en);
        } else {
            finishGame();
        }
    }
    function checkAnswer() {
        let userTranslation = $('#translation').val().trim().toLowerCase();
        let correctTranslation = gameWords[currentIndex].ua.toLowerCase();
        if (userTranslation === "") {
            $('#translation').addClass('error');
            setTimeout(() => $('#translation').removeClass('error'), 500);
            return;
        }
        if (userTranslation === correctTranslation) {
            correct++;
            $('#correct_count').text(correct);
            $('#card').css('background-color', '#d4edda');
        } else {
            wrong++;
            $('#wrong_count').text(wrong);
            $('#card').css('background-color', '#f8d7da');
        }
        setTimeout(function () {
            $('#translation').val('');
            $('#card').css('background-color', 'white');
            currentIndex++;
            loadCard();
        }, 300);
    }
    function finishGame() {
        let level = "";
        let percentage = (correct / totalWords) * 100;
        if (percentage >= 80) level = "Просунутий";
        else if (percentage >= 50) level = "Середній";
        else level = "Початківець";
        $('#level-text').text(level);
        $('#modal-score').text(correct);
        $('#result').css('display', 'flex').hide().fadeIn();
    }
    $('#card').click(function() {
        checkAnswer();
    });
    $('#restart_button').click(function() {
        initGame();
    });
    initGame();
});