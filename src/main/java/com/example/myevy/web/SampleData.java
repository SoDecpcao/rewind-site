package com.example.myevy.web;

import java.util.List;

public class SampleData {

    // Cria uma estrutura de "capítulo" (título, texto e imagem)
    public record Chapter(String titulo, String texto, String imagem) {}

    // Lista de capítulos que será mostrada na página
    public static List<Chapter> chapters() {
        return List.of(
                new Chapter(
                        "❤\uFE0FNosso Primeiro Ano Juntos!",
                        "Amor, lembrar do começo da nossa história me deixa feliz em saber que de tantas opções você me escolheu!<br>" +
                                "Sem querer, acaba que traçamos nosso destino da vida e nós ligamos um ao outro até o fim!",
                        "/img/cap2.png"
                ),
                new Chapter(
                        "💞 Meu Porto Seguro",
                        "Obrigado por ser meu abrigo e minha paz.<br>" +
                                "Só em seus braços que encontro conforto e me acalmo...<br>" +
                                "Apenas junto de você esqueço os problemas...<br>" +
                                "E tenho a certeza de que nosso amor é real.",
                        "/img/cap3.png"
                ),
                new Chapter(
                        "\uD83D\uDC9D Você é Muito Especial!",
                        "Você conseguiu reacender a chama do amor em meu coração!<br>" +
                                "Coisa que a poucos meses atrás parecia impossível<br>" +
                                "Mas você apareceu e mudou toda minha forma de pensar<br>" +
                                "Você me faz querer amar novamente<br>" +
                                "Você me faz sentir amado novamente<br>" +
                                "Você me faz querer ser melhor<br>" +
                                "Você me mostrou que amar não é ruim!<br>" +
                                "EU TE AMO!",
                        "/img/cap4.png"
                )
        );
    }
}