<?php
require('fpdf.php');
 
class PDF extends FPDF
{
 
} // FIN Class PDF
 
$pdf = new PDF();
 
$pdf->AddPage();
// Cuadro ROJO
$pdf->SetFillColor(0,222,222);
$derecha=101;
$ancho=56.5;
$alto=35.5;
$pdf->Rect($derecha,26,$ancho,$alto, 'F');

//CUADRO VERDE
$pdf->SetFillColor(0,222,222);
$derecha=8.5;
$ancho=56.5;
$alto=40;
$pdf->Rect($derecha,61.3,$ancho,$alto, 'F');

//CUADRO AZUL
$pdf->SetFillColor(0,222,222);
$derecha=65;
$ancho=36;
$alto=39.7;
$pdf->Rect($derecha,61.3,$ancho,$alto, 'F');

//CUADRO AQUA
$pdf->SetFillColor(0,222,222);
$derecha=101;
$ancho=56.5;
$alto=39.7;
$pdf->Rect($derecha,61.3,$ancho,$alto, 'F');


//CUADRO MORADO
$pdf->SetFillColor(0,222,222);
$derecha=157.5;
$ancho=36;
$alto=39.7;
$pdf->Rect($derecha,61.3,$ancho,$alto, 'F');
//$pdf->Image('a.jpg',40,50,40,27,'JPG','#');

//CUADRO AMARILLo
$pdf->SetFillColor(0,222,222);
$derecha=8.5;
$ancho=56.5;
$alto=36;
$pdf->Rect($derecha,101,$ancho,$alto, 'F');
$pdf->Image('Dragui_P1.png' , 1 ,10,200,153,'PNG', '#');
/*-----------------------------------------------------------*/

$pdf->AddPage();
//CUADRADO ROJO
$pdf->SetFillColor(0,222,222);
$derecha=84;
$ancho=30;
$alto=24;
$pdf->Rect($derecha,27.5,$ancho,$alto, 'F');

//CUADRO VERDE
$pdf->SetFillColor(0,222,222);
$derecha=30;
$ancho=30;
$alto=50;
$pdf->Rect($derecha,50.3,$ancho,$alto, 'F');


//CUADRO AZUL
$pdf->SetFillColor(0,222,222);
$derecha=60.5;
$ancho=24;
$alto=50;
$pdf->Rect($derecha,50.3,$ancho,$alto, 'F');


//CUADRO AQUA
$pdf->SetFillColor(0,222,222);
$derecha=84.5;
$ancho=30;
$alto=50;
$pdf->Rect($derecha,50.3,$ancho,$alto, 'F');

//CUADRO MORADO
$pdf->SetFillColor(0,222,222);
$derecha=114.5;
$ancho=24;
$alto=50;
$pdf->Rect($derecha,50.3,$ancho,$alto, 'F');

//CUADRADO AMARILLO
$pdf->SetFillColor(0,222,222);
$derecha=30;
$ancho=30;
$alto=23.5;
$pdf->Rect($derecha,100.5,$ancho,$alto, 'F');

$pdf->Image('Dragui_P2.png' , 1 ,10,200,153,'PNG', '#');
/*-----------------------------------------------------------*/
$pdf->AddPage();
//CUADRADO ROJO
$pdf->SetFillColor(0,222,222);
$derecha=101.5;
$ancho=38.7;
$alto=34;
$pdf->Rect($derecha,43,$ancho,$alto, 'F');

//CUADRADO VERDE
$pdf->SetFillColor(0,222,222);
$derecha=28.5;
$ancho=37.8;
$alto=25.5;
$pdf->Rect($derecha,77,$ancho,$alto, 'F');

//CUADRADO AZUL
$pdf->SetFillColor(0,222,222);
$derecha=66.5;
$ancho=37;
$alto=23.5;
$pdf->Rect($derecha,77,$ancho,$alto, 'F');

//CUADRADO AQUA
$pdf->SetFillColor(0,222,222);
$derecha=101.5;
$ancho=37;
$alto=25.5;
$pdf->Rect($derecha,77,$ancho,$alto, 'F');

//CUADRADO AQUA
$pdf->SetFillColor(0,222,222);
$derecha=127.5;
$ancho=37;
$alto=26.5;
$pdf->Rect($derecha,77,$ancho,$alto, 'F');


$pdf->Image('Dragui_P3.png' , 1 ,10,200,153,'PNG', '#');
/*-----------------------------------------------------------*/
//IMAGE (RUTA,X,Y,ANCHO,ALTO,EXTEN) 
$pdf->Output(); //Salida al navegador
?>
