


console.log(document.getElementsByClassName("btn"));
document.getElementsByClassName("btn")[0].onclick=function(){

    let tag_h1 = document.getElementsByTagName("h1");
    tag_h1[0].style.backgroundColor="red";
    tag_h1[0].style.color="white";
    tag_h1[0].style.textAlign="center";

    let id = document.getElementById("main");
    id.style.backgroundColor="green"
    id.style.color="white";
    id.style.textAlign="center";

    let cls = document.getElementsByClassName("cls");
    cls[0].style.backgroundColor="blue";
    cls[0].style.color="white";
    cls[0].style.textAlign="center";

    let ql_id = document.querySelector("#id-1");
    ql_id.style.backgroundColor="red";

    let ql_cls = document.querySelector(".cls-1");
    ql_cls.style.backgroundColor="yellow"
    ql_cls.style.color="black";
    ql_cls.style.textAlign="center";


    let qla = document.querySelectorAll(".cls-2");
    for(let i=0;i<qla.length;i++)
    {

        qla[i].style.backgroundColor="blue";
        qla[i].style.margin="5px";
        qla[i].style.width="50px";
        qla[i].style.height="50px";
        qla[i].style.textAlign="center";
        qla[i].style.boxSizing="border-box";
        qla[i].style.padding="15px 0 0 0";
    }

    let ul = document.getElementsByTagName("ul");
    ul[0].style.listStyle="none";
    ul[0].style.display="flex";
    ul[0].style.alignContent="center";
    ul[0].style.padding="0";

}