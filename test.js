const createElements=(arr)=> {
    const htmlElements=arr.map((el)=> `<spa class="btn"> ${el}</span>`)
console.log(htmlElements.join(" "))
}



const synonyms= ["hello", "hi", "yellow"]
createElements(synonyms)