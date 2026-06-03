function verificar(){
    //alert('Funcionou');
    var Data = new Date()
    var ano = Data.getFullYear()
    var fAno = document.getElementById('txtano')
    var res = document.getElementById('res')

    if(fAno.value.length == 0 || fAno.value > ano || fAno.value < 1906){
        alert('Verifique os dados e tente novamente')
    }else{
        var fSex = document.getElementsByName('radsex')
        var idade = ano - Number(fAno.value)
        var genero = ''
        var img = document.createElement('img');
        img.setAttribute('id', 'foto' );

        res.innerHTML = ' ';

        if(fSex[0].checked){
            genero = 'Homem'
            if(idade >= 0 && idade <= 10){
                //criança
                img.setAttribute('src', 'image/homem_crianca.jpg');
            }else if(idade <= 21){
                //jovem
                img.setAttribute('src', 'image/homem_jovem.jpg'); 
            }else if(idade <= 59){
                //adulto
                img.setAttribute('src', 'image/homem_adulto.jpg');
            }else{
                //idoso
                img.setAttribute('src', 'image/homem_idoso.jpg');
            }
        }else if(fSex[1].checked){
            genero = 'Mulher'
            if(idade >= 0 && idade <= 10){
                //criança
                img.setAttribute('src', 'image/mulher_crianca.jpg');
            }else if(idade <= 21){
                //jovem
                 img.setAttribute('src', 'image/mulher_jovem.jpg'); 
            }else if(idade <= 59){
                //adulta
                 img.setAttribute('src', 'image/mulher_adulta.jpg');
            }else {
                //idosa
                 img.setAttribute('src', 'image/mulher_idosa.jpg');
            }
        }
        res.innerHTML = "Detectamos um(a) " + genero + " com " + idade + " anos"
        res.appendChild(img);
        
    }
}