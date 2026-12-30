var checkInclusion = function(s1, s2) {
    let k = s1.length;
    if (k > s2.length) return false;
    let a = new Array(26).fill(0);
    let b = new Array(26).fill(0);
    for (let i = 0; i < k; i++) {
        a[s1.charCodeAt(i) - 97]++;
        b[s2.charCodeAt(i) - 97]++;
    }
    for (let i = k; i < s2.length; i++) {
        if (a.join("") === b.join("")) return true;
        b[s2.charCodeAt(i - k) - 97]--;
        b[s2.charCodeAt(i) - 97]++;
    }
    return a.join("") === b.join("");
};