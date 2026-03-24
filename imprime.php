<?php
ini_set('display_startup_errors',1);
ini_set('display_errors',1);
error_reporting(-1);
$ss = $_POST['arv'];
// La funcion explode convertira la cadena a arreglo
$tok = explode(',',$ss); 
$fig = $_POST['fig'];


if($fig=="0"){
	require('lib/fpdf.php');

	$pdf=new FPDF('L','mm','letter');
	//Primera página
	$pdf->AddPage();
	$pdf->SetFont('Arial','',15);
	$pdf->Cell(40,20);

	if($tok[0] == 0)
		$pdf->Image('impresion/Sprites_PDF/Color_base/4.png' ,15,11.5,243,197,'PNG');
	if($tok[0] == 1)
		$pdf->Image('impresion/Sprites_PDF/Color_base/3.png' ,15,11.5,243,197,'PNG');
	if($tok[0] == 2)
		$pdf->Image('impresion/Sprites_PDF/Color_base/6.png' ,15,11.5,243,197,'PNG');
	if($tok[0] == 3)
		$pdf->Image('impresion/Sprites_PDF/Color_base/5.png' ,15,11.5,243,197,'PNG');
	if($tok[0] == 4)
		$pdf->Image('impresion/Sprites_PDF/Color_base/1.png' ,15,11.5,243,197,'PNG');
	if($tok[0] == 5)
		$pdf->Image('impresion/Sprites_PDF/Color_base/2.png' ,15,11.5,243,197,'PNG');
	if($tok[0] == 6)
		$pdf->Image('impresion/Sprites_PDF/Color_base/7.png' ,15,11.5,243,197,'PNG');
	if($tok[0] == 7)
		{}

	if($tok[1] == 0)
		$pdf->Image('impresion/Sprites_PDF/Cabello/1.png' ,15,11,243	,199,'PNG');
	if($tok[1] == 1)
		$pdf->Image('impresion/Sprites_PDF/Cabello/2.png' ,15,11,243	,199,'PNG');
	if($tok[1] == 2)
		$pdf->Image('impresion/Sprites_PDF/Cabello/3.png' ,13,11,243	,199,'PNG');
	if($tok[1] == 3)
		$pdf->Image('impresion/Sprites_PDF/Cabello/4.png' ,15,11,243	,199,'PNG');
	if($tok[1] == 4)
		$pdf->Image('impresion/Sprites_PDF/Cabello/5.png' ,15,11,243	,199,'PNG');
	if($tok[1] == 5)
		$pdf->Image('impresion/Sprites_PDF/Cabello/6.png' ,15,11,243	,199,'PNG');
	if($tok[1] == 6)
		$pdf->Image('impresion/Sprites_PDF/Cabello/7.png' ,15,11,243	,199,'PNG');
	if($tok[1] == 7)
		$pdf->Image('impresion/Sprites_PDF/Cabello/8.png' ,59,11.7,199,69,'PNG');
	if($tok[1] == 8)
		$pdf->Image('impresion/Sprites_PDF/Cabello/9.png' ,59,11,198.5,86.5,'PNG');


	if($tok[2] == 0)
		$pdf->Image('impresion/Sprites_PDF/ojos/1.png' ,168,81,30,5,'PNG');
	if($tok[2] == 1)
		$pdf->Image('impresion/Sprites_PDF/ojos/2.png' ,167,76,32,10,'PNG');
	if($tok[2] == 2)
		$pdf->Image('impresion/Sprites_PDF/ojos/3.png' ,168,82,30,4,'PNG');
	if($tok[2] == 3)
		$pdf->Image('impresion/Sprites_PDF/ojos/4.png' ,167,76,32,10,'PNG');
	if($tok[2] == 4)
		$pdf->Image('impresion/Sprites_PDF/ojos/5.png' ,164,78,38,8,'PNG');
	if($tok[2] == 5)
		$pdf->Image('impresion/Sprites_PDF/ojos/6.png' ,165,76,36,12,'PNG');
	if($tok[2] == 6)
		$pdf->Image('impresion/Sprites_PDF/ojos/7.png' ,167,76,32,10,'PNG');
	if($tok[2] == 7)
		$pdf->Image('impresion/Sprites_PDF/ojos/8.png' ,167,76,32,10,'PNG');

	if($tok[3] == 0)
		$pdf->Image('impresion/Sprites_PDF/Bocas/1.png' ,176,93,14,5,'PNG');
	if($tok[3] == 1)
		$pdf->Image('impresion/Sprites_PDF/Bocas/2.png' ,176,93,14,3,'PNG');
	if($tok[3] == 2)
		$pdf->Image('impresion/Sprites_PDF/Bocas/3.png' ,178,90,12,8,'PNG');
	if($tok[3] == 3)
		$pdf->Image('impresion/Sprites_PDF/Bocas/4.png' ,176,92,14,3,'PNG');
	if($tok[3] == 4)
		$pdf->Image('impresion/Sprites_PDF/Bocas/5.png' ,179,87,9,10,'PNG');
	if($tok[3] == 5)
		$pdf->Image('impresion/Sprites_PDF/Bocas/6.png' ,177,87,13,11,'PNG');
	if($tok[3] == 6)
		$pdf->Image('impresion/Sprites_PDF/Bocas/7.png' ,171,84,24,12,'PNG');
	

	if($tok[4] == 0)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/1.png' ,15,159,127.2,16.8,'PNG');
	if($tok[4] == 1)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/2.png' ,15,159,127.2,16.8,'PNG');
	if($tok[4] == 2)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/3.png' ,15,159,127.2,16.8,'PNG');
	if($tok[4] == 3)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/4.png' ,15,159,127.2,16.8,'PNG');
	if($tok[4] == 4)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/5.png' ,15,159,128,17,'PNG');
	if($tok[4] == 5)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/6.png' ,15,159,127.2,16.8,'PNG');
	if($tok[4] == 6)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/7.png' ,15,159,127.2,16.8,'PNG');
	if($tok[4] == 7)
		$pdf->Image('impresion/Sprites_PDF/Pantalones/8.png' ,15,159,127.2,16.8,'PNG');

	if($tok[5] == 0)
		$pdf->Image('impresion/Sprites_PDF/Camisas/1.png' ,15,142.2,127.2,16.8,'PNG');
	if($tok[5] == 1)
		$pdf->Image('impresion/Sprites_PDF/Camisas/2.png' ,15,142.2,127.2,16.8,'PNG');
	if($tok[5] == 2)
		$pdf->Image('impresion/Sprites_PDF/Camisas/3.png' ,15,142.2,127.2,16.8,'PNG');
	if($tok[5] == 3)
		$pdf->Image('impresion/Sprites_PDF/Camisas/4.png' ,15,142.2,127.2,16.8,'PNG');
	if($tok[5] == 4)
		$pdf->Image('impresion/Sprites_PDF/Camisas/5.png' ,15,142.2,127.2,16.8,'PNG');
	if($tok[5] == 5)
		$pdf->Image('impresion/Sprites_PDF/Camisas/6.png' ,15,142.2,127.2,16.8,'PNG');
	if($tok[5] == 6)
		$pdf->Image('impresion/Sprites_PDF/Camisas/7.png' ,15,142.2,127.2,16.8,'PNG');
	if($tok[5] == 7)
		$pdf->Image('impresion/Sprites_PDF/Camisas/8.png' ,15,142.2,127.2,16.8,'PNG');


	if($tok[6] == 0)
		$pdf->Image('impresion/Sprites_PDF/Forma/1.png' ,37,144,98,31,'PNG');
	if($tok[6] == 1)
		$pdf->Image('impresion/Sprites_PDF/Forma/2.png' ,33,144,102,31,'PNG');
	if($tok[6] == 2)
		$pdf->Image('impresion/Sprites_PDF/Forma/3.png' ,34,143,100,32,'PNG');
	if($tok[6] == 3)
		$pdf->Image('impresion/Sprites_PDF/Forma/4.png' ,35,144,100,31,'PNG');
	if($tok[6] == 4)
		$pdf->Image('impresion/Sprites_PDF/Forma/5.png' ,38,144,96,31,'PNG');
	if($tok[6] == 5)
		$pdf->Image('impresion/Sprites_PDF/Forma/6.png' ,34,144,100,32,'PNG');


	if($tok[7] == 0)
		$pdf->Image('impresion/Sprites_PDF/Orejas/1.png' ,161,54,45,10,'PNG');
	if($tok[7] == 1)
		$pdf->Image('impresion/Sprites_PDF/Orejas/2.png' ,152,81,62,8,'PNG');
if($tok[7] == 2)
		$pdf->Image('impresion/Sprites_PDF/Orejas/3.png' ,152,81,62,8,'PNG');
if($tok[7] == 3)
			$pdf->Image('impresion/Sprites_PDF/Orejas/4.png' ,161,55,45,8,'PNG');
	if($tok[7] == 4)
	$pdf->Image('impresion/Sprites_PDF/Orejas/5.png' ,146,73,75,18,'PNG');
	if($tok[7] == 5)
		$pdf->Image('impresion/Sprites_PDF/Orejas/6.png' ,149,70,68.5,11,'PNG');


	if($tok[8] == 0)
		$pdf->Image('impresion/Sprites_PDF/Narices/1.png' ,179,87,8,3,'PNG');
	if($tok[8] == 1)
		$pdf->Image('impresion/Sprites_PDF/Narices/2.png' ,178,82,5,8,'PNG');
	if($tok[8] == 2)
		$pdf->Image('impresion/Sprites_PDF/Narices/3.png' ,180,84,4,6,'PNG');
	if($tok[8] == 3)
		$pdf->Image('impresion/Sprites_PDF/Narices/4.png' ,179,86,9,4,'PNG');
	if($tok[8] == 4)
			$pdf->Image('impresion/Sprites_PDF/Narices/5.png' ,180,86,6,3,'PNG');
if($tok[8] == 5)
	$pdf->Image('impresion/Sprites_PDF/Narices/6.png' ,182,86,3,2,'PNG');
if($tok[8] == 6)
	$pdf->Image('impresion/Sprites_PDF/Narices/7.png' ,181,86,5,4,'PNG');
if($tok[8] == 7)
	$pdf->Image('impresion/Sprites_PDF/Narices/8.png' ,178,85,11,7,'PNG');


if($tok[9] == 0){
	if($tok[8] == 3)
	$pdf->Image('impresion/Sprites_PDF/Bigote/1.png' ,173,89,21,20,'PNG');
	else
		$pdf->Image('impresion/Sprites_PDF/Bigote/1.png' ,173,90,21,20,'PNG');
}
if($tok[9] == 1)
	$pdf->Image('impresion/Sprites_PDF/Bigote/2.png' ,173,91,19,3,'PNG');
if($tok[9] == 2)
	$pdf->Image('impresion/Sprites_PDF/Bigote/3.png' ,171,90,25,8,'PNG');


if($tok[10] == 0){
	$pdf->Image('impresion/Sprites_PDF/Accesorios/1.png' ,230,110,22,75,'PNG');
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,178,63,7,7,'PNG');
}
if($tok[10] == 1){
	$pdf->Image('impresion/Sprites_PDF/Accesorios/2.png' ,230,150,18,12,'PNG');
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,200,63,7,7,'PNG');
}
if($tok[10] == 2){
	$pdf->Image('impresion/Sprites_PDF/Accesorios/3.png' ,230,110,24,87,'PNG');
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,178,63,7,7,'PNG');
}
if($tok[10] == 3){
	$pdf->Image('impresion/Sprites_PDF/Accesorios/6.png' ,225,110,50,30,'PNG');
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,178,63,7,7,'PNG');
}

if($tok[11] == 0)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/4.png' ,111,143,30,30,'PNG');

if($tok[12] == 0){
	$pdf->Image('impresion/Sprites_PDF/Accesorios/5.png' ,158,170,10,8,'PNG');
	if($tok[6] == 0)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,36,155,5,5,'PNG');
	if($tok[6] == 1)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,34,153,5,5,'PNG');
	if($tok[6] == 2)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,33,154,5,5,'PNG');
	if($tok[6] == 3)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,35,153,5,5,'PNG');
	if($tok[6] == 4)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,39,146,5,5,'PNG');
	if($tok[6] == 5)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/colbon.png' ,35,153,5,5,'PNG');

}

if($tok[13] == 0)
	$pdf->Image('impresion/Sprites_PDF/Gafas/1.png' ,164,80,38,8,'PNG');
if($tok[13] == 1)
	$pdf->Image('impresion/Sprites_PDF/Gafas/2.png' ,164,76,38,12,'PNG');


if($tok[14] == 0)
	$pdf->Image('impresion/Sprites_PDF/Accesorios/7.png' ,55,142.2,13,13,'PNG');

$pdf->Image('impresion/Plantilla.png' ,10,10,250,200,'PNG');
//$pdf->addPage();

//}
$pdf->Output();
}
else
	if($fig=="1"){
		require('lib/fpdf.php');

		$pdf=new FPDF('L','mm','letter');
		//Primera página
		$pdf->AddPage();
		$pdf->SetFont('Arial','',15);
		
														//hoja 1
		if($tok[0] == 0){
			$pdf->Image('impresion/dragui/cabeza/1.png' ,48,52,179,125,'PNG');
			$pdf->Image('impresion/dragui/cabeza/11.png' ,40,38,58,42,'PNG');
		}
		if($tok[0] == 1){
			$pdf->Image('impresion/dragui/cabeza/1.png' ,48,52,179,125,'PNG');
			$pdf->Image('impresion/dragui/cabeza/22.png' ,40,38,58,42,'PNG');
		}
		if($tok[0] == 2){
			$pdf->Image('impresion/dragui/cabeza/1.png' ,48,52,179,125,'PNG');
			$pdf->Image('impresion/dragui/cabeza/33.png' ,40,38,58,42,'PNG');
		}
		if($tok[0] == 3){
			$pdf->Image('impresion/dragui/cabeza/1.png' ,48,52,179,125,'PNG');
			$pdf->Image('impresion/dragui/cabeza/44.png' ,40,38,58,42,'PNG');
		}
		if($tok[0] == 4){
			$pdf->Image('impresion/dragui/cabeza/1.png' ,48,52,179,125,'PNG');
			$pdf->Image('impresion/dragui/cabeza/55.png' ,40,38,58,42,'PNG');
		}
		if($tok[0] == 5){
			$pdf->Image('impresion/dragui/cabeza/1.png' ,48,52,179,125,'PNG');
			$pdf->Image('impresion/dragui/cabeza/66.png' ,40,38,58,42,'PNG');
		}

$pdf->Image('impresion/dragui/cabeza/Dragui_P1.png' ,15,10,243,199,'PNG');
		if($tok[2] == 0){
			$pdf->Image('impresion/dragui/cabeza/111.png' ,48.5,37,117,57,'PNG');
		}
		if($tok[2] == 1){
			$pdf->Image('impresion/dragui/cabeza/222.png' ,48.5,37,117,57,'PNG');
		}
		if($tok[2] == 2){ 
			$pdf->Image('impresion/dragui/cabeza/333.png' ,48.5,37,117,57,'PNG');
		}
		if($tok[2] == 3){
			$pdf->Image('impresion/dragui/cabeza/444.png' ,48.5,37,117,57,'PNG');
		}
		if($tok[2] == 4){
			$pdf->Cell(40,20,$tok[2]);
			$pdf->Image('impresion/dragui/cabeza/555.png' ,48.5,37,117,57,'PNG');
		}
		if($tok[2] == 5){			
			$pdf->Image('impresion/dragui/cabeza/666.png' ,48.5,37,117,57,'PNG');
		}
															
															//hoja 2
		
		$pdf->addPage();
		if($tok[0] == 0){
			$pdf->Image('impresion/dragui/tronco/11.png' ,40,22,199,180,'PNG');
		}
		if($tok[0] == 1){
			$pdf->Image('impresion/dragui/tronco/22.png' ,40,22,199,180,'PNG');
		}
		if($tok[0] == 2){
			$pdf->Image('impresion/dragui/tronco/33.png' ,40,22,199,180,'PNG');
		}
		if($tok[0] == 3){
			$pdf->Image('impresion/dragui/tronco/44.png' ,40,22,199,180,'PNG');
		}
		if($tok[0] == 4){
			$pdf->Image('impresion/dragui/tronco/66.png' ,40,22,199,180,'PNG');
		}
		if($tok[0] == 5){
			$pdf->Image('impresion/dragui/tronco/55.png' ,40,22,199,180,'PNG');
		}
		$pdf->Image('impresion/dragui/tronco/Dragui_P2.png',1,0,270,218,'PNG');


															//hoja 3
		$pdf->addPage();
		if($tok[0] == 0){
			$pdf->Image('impresion/dragui/pies/1.png' ,27,20,222,137,'PNG');
		}
		if($tok[0] == 1){
			$pdf->Image('impresion/dragui/pies/2.png' ,27,20,222,137,'PNG');
		}
		if($tok[0] == 2){
			$pdf->Image('impresion/dragui/pies/3.png' ,27,20,222,137,'PNG');
		}
		if($tok[0] == 3){
			$pdf->Image('impresion/dragui/pies/4.png' ,27,20,222,137,'PNG');
		}
		if($tok[0] == 4){
			$pdf->Image('impresion/dragui/pies/5.png' ,27,20,222,137,'PNG');
		}
		if($tok[0] == 5){
			$pdf->Image('impresion/dragui/pies/6.png' ,27,20,222,137,'PNG');
		}

		if($tok[4] == 0){
			$pdf->Image('impresion/dragui/barriga/1.png' ,133,55,80,66,'PNG');
		}
		if($tok[4] == 1){
			$pdf->Image('impresion/dragui/barriga/2.png' ,133,55,80,66,'PNG');
		}
		if($tok[4] == 2){
			$pdf->Image('impresion/dragui/barriga/3.png' ,133,55,80,66,'PNG');
		}
		if($tok[4] == 3){
			$pdf->Image('impresion/dragui/barriga/4.png' ,133,55,80,66,'PNG');
		}
		if($tok[4] == 4){
			$pdf->Image('impresion/dragui/barriga/5.png' ,133,55,80,66,'PNG');
		}
		if($tok[4] == 5){
			$pdf->Image('impresion/dragui/barriga/6.png' ,133,55,80,66,'PNG');
		}



		$pdf->Image('impresion/dragui/pies/Dragui_P3.png',18,0,240,190,'PNG');


		$pdf->Output();
	}?>