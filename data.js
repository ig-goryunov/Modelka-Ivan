var KEY = 'cases';
var memory = null;

function seedCases() {
    return [];
}

function getCases() {
    try {
        var raw = localStorage.getItem(KEY);
        if (!raw) {
            var list = seedCases();
            try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
            return list;
        }
        return JSON.parse(raw);
    } catch (e) {
        return memory || seedCases();
    }
}

function saveCases(list) {
    memory = list;
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
}

function getCase(id) {
    var list = getCases();
    for (var i = 0; i < list.length; i++) {
        if (String(list[i].id) === String(id)) return list[i];
    }
    return null;
}