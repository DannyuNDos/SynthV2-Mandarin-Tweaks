function getClientInfo() {
    return {
        "name": "Mandarin Tweaks",
        "category": "Unofficial language support",
        "author": "Dannyu NDos",
        "versionNumber": 0,
        "minEditorVersion": 131330,
        "type": "SidePanelSection"
    };
}

const TITLE = "MANDARIN TWEAKS";
const MESSAGE = "Select notes with Mandarin lyrics, and press the button below.";
const BUTTON_TEXT = "Disassemble diphthongs and triphthongs";
function getTranslations(langCode) {
    if (langCode == "ja-jp") {
        return [
            [TITLE, "官話発音矯正"],
            [MESSAGE, "官話の歌詞が書いてある音符たちを選択して、ボタンを押してください。"],
            [BUTTON_TEXT, "二重母音と三重母音を分解する"]
        ];
    }
    else if (langCode == "zh-cn") {
        return [
            [TITLE, "官话发音校正"],
            [MESSAGE, "选择写有官话歌词的音符们，按下按键。"],
            [BUTTON_TEXT, "分解双元音和三元音"]
        ];
    }
    else if (langCode == "zh-tw") {
        return [
            [TITLE, "官話發音校正"],
            [MESSAGE, "選擇寫有官話歌詞的音符們，按下按鍵。"],
            [BUTTON_TEXT, "分解雙元音和三元音"]
        ];
    }
    else if (langCode == "ko-kr") {
        return [
            [TITLE, "관화 발음교정"],
            [MESSAGE, "관화 가사가 적힌 음표들을 선택하고, 버튼을 눌러주세요."],
            [BUTTON_TEXT, "이중모음과 삼중모음을 분해하기"]
        ];
    }
    else if (langCode == "fr-fr") {
        return [
            [TITLE, "RÉGLAGES DU MANDARIN"],
            [MESSAGE, "Sélectionnez des notes avec les paroles du Mandarin, et appuyez sur un bouton."],
            [BUTTON_TEXT, "Désassembler les diphtongues et les triphtongues"]
        ];
    }
    else if (langCode == "es-la") {
        return [
            [TITLE, "AJUSTES EN MANDARÍN"],
            [MESSAGE, "Seleccione notas con las letras de Mandarín, y apriete un botón."],
            [BUTTON_TEXT, "Désassembler les diphtongues et les triphtongues"]
        ];
    }
    else if (langCode == "de-de") {
        return [
            [TITLE, "MANDARIN ÄNDERUNGEN"],
            [MESSAGE, "Wählen Sie die Noten mit Mandarin-Texten und drücken Sie eine Taste."],
            [BUTTON_TEXT, "Zerlegen von Diphthongen und Triphthongen"]
        ];
    }
}

function tweakMandarin(note, phonemeStr) {
    var newPhonemeStr = phonemeStr;
    function replacer(regex, replacement) {
        const candidate = newPhonemeStr.replace(new RegExp(/(^|\s)/.source + regex.source + /(\s|$)/.source, "g"), "$1" + replacement + "$2");
        if (candidate != phonemeStr) {
            newPhonemeStr = candidate;
            return true;
        }
        return false;
    }
    replacer(/yE :n/, "y :n"); replacer(/yE|y{/, "H e");
    replacer(/au/, "a u^"); replacer(/ou/, "@ u^");
    replacer(/ia/, "j a"); replacer(/ie|iE/, "j e"); replacer(/iau/, "j a u^"); replacer(/jou/, "j @ u^");
    replacer(/iA/, "j A");
    replacer(/ua/, "w a"); replacer(/uo/, "w O"); replacer(/ue/, "w e"), replacer(/u@/, "w @");
    replacer(/uA/, "w A");
    replacer(/j j/, "j"); replacer(/j H/, "H"); replacer(/w w/, "w");
    if (phonemeStr != newPhonemeStr) {
        note.setPhonemes(newPhonemeStr);
    }
}

var buttonValue = SV.create("WidgetValue");
buttonValue.setValueChangeCallback(function () {
    const mainEditor = SV.getMainEditor();
    const selectedNotes = mainEditor.getSelection().getSelectedNotes().sort(function (note1, note2) { return note1.getOnset() - note2.getOnset(); });
    for (var i = 0; i < selectedNotes.length; ++i) {
        const note = selectedNotes[i];
        note.setAttributes({ "phoneset": "xsampa" });
    }
    function callback() {
        const phonemes = SV.getPhonemesForGroup(mainEditor.getCurrentGroup());
        for (var i = 0; i < selectedNotes.length; ++i) {
            const note = selectedNotes[i];
            const j = note.getIndexInParent();
            tweakMandarin(note, phonemes[j]);
        }
    }
    SV.setTimeout(400, callback);
});

function getSidePanelSectionState() {
    return {
        "title": SV.T(TITLE),
        "rows": [
            {
                "type": "Label",
                "text": SV.T(MESSAGE),
            },
            {
                "type": "Container",
                "columns": [
                    {
                        "type": "Button",
                        "text": SV.T(BUTTON_TEXT),
                        "value": buttonValue
                    }
                ]
            }
        ]
    };
}
