
//direcionar pro wpp
document.querySelector('#bt_contato').addEventListener('click',function(){
    window.alert('Estamos redirecionando você para o Whatsapp...')
    window.location.href='http://wa.me/5511932105096';
})  //direcionar pro portfólio

//pedi ajuda para ia para validar esse ponto, não estava conseguindo fazer a validação no caso de não ter o @, apenas se houvesse o campo email vazio.
document.querySelector('#bt_enviar').addEventListener('click', function(){
    let email = document.querySelector('#email').value;
    
    if(email === '' || !email.includes('@')){
        window.alert('Por favor, insira um e-mail válido!');
    } else {
        window.alert('MENSAGEM ENVIADA!!!!!!!');
    }
})//validação do campo email