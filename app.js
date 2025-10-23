function fibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];

    let sequence = [0, 1];

    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i -2]);
    }

    return sequence;
}

console.log(fibs(8));

function fibsRec(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const seq = fibsRec(n - 1);
    seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    return seq;
}

console.log(fibsRec(8));
console.log("This was printed recursively");
