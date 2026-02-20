const find_numbers=(numbers, target) => {
    let start = 0;
    let end = 0; //numbers.length - 1;
    let mid = Math.floor((numbers.length) / 2);

    if (numbers[mid] < target) {
        console.log("LESS")
        start = mid;
        end = numbers.length - 1;
    } else if (numbers[mid] > target) {
        console.log("GREAT");
        start = 0;
        end = mid;
    }
    console.log({
        start,
        end,
        mid
    })
    while (start < end) {
        console.log({
            start: numbers[start],
            target
        })
        if (numbers[start] === target) {
            console.log("Found!")
            return start;
        }
        start++;
    }
}

find_numbers([1, 2, 3, 4, 5, 6, 7, 8, 9], 7);