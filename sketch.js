function setup(){
  createCanvas(400, 600);
  background(255);
}

function draw(){
  if(mouseIsPressed){
    // blue scribble lines
    stroke(0,100,255);
    strokeWeight(2);
    line(pmouseX, pmouseY, mouseX, mouseY);

    // occasionally add red dots/dashes
    if(random(1)<0.1){
      noStroke();
      fill(255,0,0);
      if(random(1)<0.5) ellipse(mouseX+random(-20,20), mouseY+random(-20,20), 4); 
      else rect(mouseX+random(-20,20), mouseY+random(-20,20), 10,2);
    }

    // occasionally add blue vertical strokes
    if(random(1)<0.1){
      stroke(0,0,150);
      strokeWeight(3);
      let x=mouseX+random(-20,20), y=mouseY+random(-20,20);
      line(x,y,x,y+10);
    }
  }
}