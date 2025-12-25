const inpt=document.querySelector('.inpt-txt');
const btn=document.querySelector('.btn-add');
const list=document.querySelector('#list');

btn.addEventListener('click',function(){
    const taskvalue=inpt.value;
    const divv=document.createElement('div');
    divv.style.backgroundColor='white';
    divv.style.width='700px';
    divv.style.height='50px';
    divv.style.marginTop='10px';
    divv.style.borderRadius='12px';
    divv.style.padding='30px';
    divv.style.display = 'flex';
    divv.style.alignItems = 'center';
    divv.style.justifyContent = 'space-between';
    divv.style.boxShadow = '0px 2px 4px 0px #000000';
    const left = document.createElement('div');
    left.style.display = 'flex';
    left.style.alignItems = 'center';
    left.style.gap = '10px';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const span = document.createElement('span');
    span.innerText = taskvalue;

    left.appendChild(checkbox);
    left.appendChild(span);

    const trash = document.createElement('span');
    const trashimg=document.createElement('img');
    trashimg.src='assets/images/trash.png';
    trashimg.style.width='20px';
    trashimg.style.cursor = 'pointer';
    trash.appendChild(trashimg);
    trash.style.fontSize = '20px';

    trash.addEventListener('click', function () {
        divv.remove();
    });

    divv.appendChild(left);
    divv.appendChild(trash);
    list.appendChild(divv);

    inpt.value = '';



})
