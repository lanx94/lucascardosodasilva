document.querySelector('#bt_sim').addEventListener('click',function(){
    window.alert('Bem-vindo(a). É com satisfação que submeto os meus trabalhos à vossa correção.')
    window.location.href = 'sobre_mim.html';
})//direcionar pro index

document.querySelector('#bt_nao').addEventListener('click',function(){
    window.alert('Somente professores podem ver essa pagina, até mais!')
    window.location.href='https://www.google.com';
})//direcionar pro google
