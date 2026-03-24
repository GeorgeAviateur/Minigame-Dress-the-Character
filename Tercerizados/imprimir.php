<?php
require('fpdf.php');
 
class PDF extends FPDF
{
 
} // FIN Class PDF
 
$pdf = new PDF();
 
$pdf->AddPage();


switch($_REQUEST["color"])
{
default: $R=255;$G=255;$B=255; break;
case "textures/colores/amarillo/":$R=244;$G=213;$B=27; break;//(244, 213, 27);
case "textures/colores/azul/":    $R=100;$G=225;$B=255; break;//(100, 225, 255);
case "textures/colores/violeta/": $R=222;$G=78;$B=235; break;//rgb(222, 78, 235);
case "textures/colores/rojo/":    $R=190;$G=4;$B=17; break;//rgb(190, 4, 17);
case "textures/colores/verde/":   $R=35;$G=226;$B=35; break;//(35, 226, 35);
case "textures/colores/cafe/":    $R=153;$G=101;$B=51; break;//153, 101, 51);
case "textures/colores/durazno/": $R=247;$G=219;$B=197; break;//(247, 219, 197);
}



/*Cabeza Arriba*/
$pdf->SetFillColor($R,$G,$B);
$ancho=40;
$alto=40;
$derecha=120;
$pdf->Rect($derecha,11,$ancho,$alto, 'F');

/*CARA*/
$pdf->SetFillColor($R,$G,$B);
$ancho=40;
$alto=27;
$derecha=120;
$pdf->Rect($derecha,51,$ancho,$alto, 'F');



/*LAREARAL DERECHA*/
$pdf->SetFillColor($R,$G,$B);
$ancho=40;
$alto=27;
$derecha=160;
$pdf->Rect($derecha,51,$ancho,$alto, 'F');

/*LAREARAL IZQUIERDA*/
$pdf->SetFillColor($R,$G,$B);
$ancho=40;
$alto=27;
$derecha=80;
$pdf->Rect($derecha,51,$ancho,$alto, 'F');

$pdf->SetFillColor($R,$G,$B);
$ancho=40;
$alto=27;
$derecha=40;
$pdf->Rect($derecha,51,$ancho,$alto, 'F');

/*Cabeza ABAJO*/
$pdf->SetFillColor($R,$G,$B);
$ancho=40;
$alto=40;
$derecha=120;
$pdf->Rect($derecha,78,$ancho,$alto, 'F');


/*------------------------------------[ cuadro abajo  ]--------------------------------------------------------------------*/

/*Cabeza Arriba*/
$pdf->SetFillColor($R,$G,$B);
$ancho=25;
$alto=25;
$derecha=30.5;
$pdf->Rect($derecha,86.5,$ancho,$alto, 'F');

/*CARA*/
$pdf->SetFillColor($R,$G,$B);
$ancho=25;
$alto=25;
$derecha=30.5;
$pdf->Rect($derecha,111.5,$ancho,$alto, 'F');




/*LAREARAL DERECHA*/
$pdf->SetFillColor($R,$G,$B);
$ancho=25.5;
$alto=25;
$derecha=55.5;
$pdf->Rect($derecha,111.5,$ancho,$alto, 'F');


$pdf->SetFillColor($R,$G,$B);
$ancho=25.5;
$alto=25;
$derecha=55.5+25.5;
$pdf->Rect($derecha,111.5,$ancho,$alto, 'F');

/*----------[ manorolo ]----------------------*/
$ancho=26;
$alto=26;
$x=55.5+25.5;
$y=110;
$pdf->Image($_REQUEST["accesorio_espalda"] ,$x ,$y,$ancho,$alto,'PNG', '#');



/*LAREARAL IZQUIERDA*/
$pdf->SetFillColor($R,$G,$B);
$ancho=25.5;
$alto=25;
$derecha=30.5-25.5;
$pdf->Rect($derecha,111.5,$ancho,$alto, 'F');

/*Cabeza ABAJO*/
$pdf->SetFillColor($R,$G,$B);
$ancho=25;
$alto=25;
$derecha=30.5;
$pdf->Rect($derecha,(111.5+25),$ancho,$alto, 'F');
/*----------------------------------------------------------------------*/
switch($_REQUEST["cabello"])
{
default:
$op=explode("/",$_REQUEST["cabello"]);
$op=$op[3];
$ancho=40;
$alto=40;
$x=120;$y=11;$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');
$alto=27;
$y=51;
$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+40);$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-80;$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-40;$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');


$ancho=25;
$x=30.5;
$alto=25;
$y=111.5;
$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+$ancho);$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+$ancho);$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-($ancho*3);$pdf->Image("textures/cabello/img".$op,$x ,$y,$ancho,$alto,'PNG', '#');

break;
case "textures/cabello/torso/0.png": break;
case "textures/cabello/torso/1.png":
/*----------[  CARA TRITON ]----------------------*/
$ancho=40;
$alto=40;
$x=120;$y=11;$pdf->Image("textures/cabello/cara_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');
$alto=27;
$y=51;
$pdf->Image("textures/cabello/cara_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+40);$pdf->Image("textures/cabello/cara_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-80;$pdf->Image("textures/cabello/cara_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-40;$pdf->Image("textures/cabello/cara_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');


$ancho=25;
$x=30.5;
$alto=25;
$y=111.5;
$pdf->Image("textures/cabello/cuerpo_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+$ancho);$pdf->Image("textures/cabello/cuerpo_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+$ancho);$pdf->Image("textures/cabello/cuerpo_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-($ancho*3);$pdf->Image("textures/cabello/cuerpo_triton.png",$x ,$y,$ancho,$alto,'PNG', '#');



break;
case "textures/cabello/torso/2.png":
/*----------[  CARA GATO ]----------------------*/
$ancho=40;
$alto=40;
$x=120;$y=11;$pdf->Image("textures/cabello/cara_2.png",$x ,$y,$ancho,$alto,'PNG', '#');
$alto=27;
$y=51;
$pdf->Image("textures/cabello/cara_2.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+40);$pdf->Image("textures/cabello/cara_2.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-80;$pdf->Image("textures/cabello/cara_2.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-40;$pdf->Image("textures/cabello/cara_2.png",$x ,$y,$ancho,$alto,'PNG', '#');


$ancho=25;
$x=30.5;
$alto=25;
$y=111.5;
$pdf->Image("textures/cabello/cuerpo_2.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+$ancho);$pdf->Image("textures/cabello/cuerpo_2.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=($x+$ancho);$pdf->Image("textures/cabello/cuerpo_2.png",$x ,$y,$ancho,$alto,'PNG', '#');
$x=$x-($ancho*3);$pdf->Image("textures/cabello/cuerpo_2.png",$x ,$y,$ancho,$alto,'PNG', '#');


break;
}


/*----------[  OJOS ]----------------------*/
$ancho=40;
$alto=27;
$x=120;
$y=51;
$pdf->Image($_REQUEST["ojos"] ,$x ,$y,$ancho,$alto,'PNG', '#');
/*----------[  accesorios ]----------------------*/
$ancho=40;
$alto=27;
$x=120;
$y=51;
$pdf->Image($_REQUEST["accesorio_ojos"] ,$x ,$y,$ancho,$alto,'PNG', '#');

/*----------[  BOCA ]----------------------*/
$ancho=40;
$alto=27;
$x=120;
$y=51;
$pdf->Image($_REQUEST["boca"] ,$x ,$y,$ancho,$alto,'PNG', '#');


/*----------[  bigote ]----------------------*/
$ancho=40;
$alto=27;
$x=120;
$y=51;
$pdf->Image($_REQUEST["bigote"] ,$x ,$y,$ancho,$alto,'PNG', '#');


/*----------[  NARIZ ]----------------------*/
$ancho=40;
$alto=27;
$x=120;
$y=51;
$pdf->Image($_REQUEST["nariz"] ,$x ,$y,$ancho,$alto,'PNG', '#');




/*----------[  orejas ]----------------------*/
$ancho=65;
$alto=50;
$x=108;
$y=39;
$pdf->Image($_REQUEST["orejas"] ,$x ,$y,$ancho,$alto,'PNG', '#');


/*----------[ moño ]----------------------*/
$ancho=10;
$alto=10;
$x=175;
$y=90;
$pdf->Image($_REQUEST["mono"] ,$x ,$y,$ancho,$alto,'PNG', '#');

/*----------[ mano_rolog ]----------------------*/
$ancho=10;
$alto=10;
$x=175;
$y=100;
$pdf->Image($_REQUEST["accesorio_mano"] ,$x ,$y,$ancho,$alto,'PNG', '#');



/*----------[cabeceras ]----------------------*/
$ancho=60;
$alto=45;
$x=120;
$y=120;
$pdf->Image($_REQUEST["head"] ,$x ,$y,$ancho,$alto,'PNG', '#');



/*----------[ FROMAS ]----------------------*/
$ancho=65;
$alto=40;
$x=10;
$y=180;
$pdf->Image($_REQUEST["formas"] ,$x ,$y,$ancho,$alto,'PNG', '#');


/*----------[ ropa1 ]----------------------*/
$ancho=25.5;
$alto=16;
$x=30.5;
$y=111.5;
$pdf->Image($_REQUEST["ropa1"] ,$x ,$y,$ancho,$alto,'PNG', '#');

/*----------[ pantalon ]----------------------*/
$ancho=25.5;
$alto=9;
$x=30.5;
$y=111.5+16;
$pdf->Image($_REQUEST["pantalon1"] ,$x ,$y,$ancho,$alto,'PNG', '#');



$pdf->Image('Plantilla_modelo_humano.png' , 1 ,10,200,153,'PNG', '#');
/*-----------------------------------------------------------*/

//IMAGE (RUTA,X,Y,ANCHO,ALTO,EXTEN) 
$pdf->Output(); //Salida al navegador
?>
