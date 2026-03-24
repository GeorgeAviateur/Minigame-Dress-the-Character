function onDocumentMouseMove( event ) {;
event.preventDefault();
mouse.x = ( event.clientX / window.innerWidth ) * 2 - 1;
mouse.y = - ( event.clientY / window.innerHeight ) * 2 + 1;
}


function onDocumentClick()
{


if(mouse.x!==0)
{
	
	raycaster.setFromCamera( mouse,camera);
	intersects = raycaster.intersectObjects(objects);
	if ( intersects.length > 0 )
	{intersects[0].object.ejecutar();}
}
}