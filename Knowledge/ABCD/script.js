const letters={
    A:{image:'../ABCD//ABCD-Image/apple.jpg',word:'Apple'},
    B:{image:'../ABCD/ABCD-Image/banana.jpg',word:'Banana'},
    C:{image:'../ABCD/ABCD-Image/chocolate.jpg',word:'Chocolate'},
    D:{image:'../ABCD/ABCD-Image/dragon.jpg',word:'Dradon Fruit'},
    E:{image:'../ABCD/ABCD-Image/elephant.jpg',word:'Elephant'},
    F:{image:'../ABCD/ABCD-Image/fish.png',word:'Fish'},
    G:{image:'../ABCD/ABCD-Image/grapes.png',word:'Grapes'},
    H:{image:'../ABCD/ABCD-Image/horse.png',word:'Horse'},
    I:{image:'../ABCD/ABCD-Image/ice-cream.png',word:'Ice-cream'},
    J:{image:'../ABCD/ABCD-Image/jelly.png',word:'Jelly'},
    K:{image:'../ABCD/ABCD-Image/key.png',word:'Key'},
    L:{image:'../ABCD/ABCD-Image/lion.png',word:'Lion'},
    M:{image:'../ABCD/ABCD-Image/mango.png',word:'Mango'},
    N:{image:'../ABCD/ABCD-Image/noodles.png',word:'Noodles'},
    O:{image:'../ABCD/ABCD-Image/onion.png',word:'Onion'},
    P:{image:'../ABCD/ABCD-Image/potato.jpg',word:'Potato'},
    Q:{image:'../ABCD/ABCD-Image/queen.png',word:'Queen'},
    R:{image:'../ABCD/ABCD-Image/rabbit.png',word:'Rabbit'},
    S:{image:'../ABCD/ABCD-Image/sunflower.jpg',word:'Sunflower'},
    T:{image:'../ABCD/ABCD-Image/toy.jpg',word:'Toy'},
    U:{image:'../ABCD/ABCD-Image/umbrella.png',word:'Umbrella'},
    V:{image:'../ABCD/ABCD-Image/violin.jpg',word:'Violin'},
    W:{image:'../ABCD/ABCD-Image/watermelon.jpg',word:'Watermelon'},
    X:{image:'../ABCD/ABCD-Image/xylophone.jpg',word:'Xylophone'},
    Y:{image:'../ABCD/ABCD-Image/yo.jpg',word:'Yo-Yo'},
    Z:{image:'../ABCD/ABCD-Image/zibra.jpg',word:'Zebra'},
};
const letterGrid=document.getElementById("letterGrid");
const displayArea=document.getElementById("displayArea");
const letterImage=document.getElementById("letterImage");
const wordText=document.getElementById("wordText");

for(let letter in letters){
    let btn=document.createElement("button");
    btn.innerText=letter;
    btn.onclick=() => {
        letterImage.src=letters[letter].image;
        wordText.innerText=letters[letter].word;
    };
    letterGrid.appendChild(btn);
}