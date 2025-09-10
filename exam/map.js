function raqamlarYigindisiString(son) {
    const sonStr = son.toString();
    let yigindi = 0;
    for (let i = 0; i < sonStr.length; i++) {
        yigindi += parseInt(sonStr[i]);
    }
    return yigindi;
}

const uchXonaliSon = prompt("inter number ");
const natija = raqamlarYigindisiString(uchXonaliSon);
console.log(natija);