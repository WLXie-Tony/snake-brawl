/* Original 64-unit drawings. The sprite is inline so the site works from file: and offline WebViews. */
(() => {
  'use strict';
  const palette = {
    sun:['#fff668','#ffac12','#f77b07'], ruby:['#ff9a74','#ff455f','#ce215e'],
    blue:['#7ffaff','#14b9ff','#2865dd'], leaf:['#c5ff74','#44e385','#00a591'],
    grape:['#edb6ff','#ad68ff','#7235d0'], paper:['#fff','#fff7dc','#ffc96c']
  };
  const defs = Object.entries(palette).map(([id,cs]) =>
    '<linearGradient id="g-'+id+'" x2="0" y2="1">'+cs.map((c,i)=>'<stop offset="'+[0,.62,1][i]+'" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('');
  const paint = c => palette[c] ? 'url(#g-'+c+')' : c;
  const p = (d,c='none',s=3.3) => '<path d="'+d+'" fill="'+paint(c)+'" stroke-width="'+s+'"/>';
  const o = (x,y,r,c,s=3.3) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke-width="'+s+'" fill="'+paint(c)+'"/>';
  const g = (a,v) => '<g transform="'+a+'">'+v+'</g>';
  const star = (x,y,k,c='sun') => g('translate('+x+' '+y+') scale('+k+')',p('M0-19 6-7 20-5 10 5 13 19 0 12-13 19-10 5-20-5-6-7Z',c));
  const gleam = (x,y) => g('translate('+x+' '+y+')',p('M-2 6Q-5 4 0 0Q7-4 6 0L1 5Z','white',0));
  const medal = o(32,32,26,'sun',4)+o(32,32,19,'#ffb71a',1.6)+star(32,31,.8,'#fff585')+gleam(15,12);
  const crown = p('M10 43 6 16 22 27 32 9 43 27 58 16 54 43Z','sun',4)+
    p('M11 43H53Q57 43 55 52H9Q7 43 11 43Z','sun')+p('M32 24 39 32 32 40 25 32Z','ruby',2.5)+o(6,15,4,'sun',2.6)+o(58,15,4,'sun',2.6)+o(32,9,4,'sun',2.6);
  const sword=p('M23 48 13 39 45 7 58 5 56 17Z','paper')+p('M21 40 51 11 26 44Z','#72d9ff',0)+p('M4 30 34 60 40 53 11 24Z','sun')+p('M6 51 15 42 23 50 14 59Z','ruby');
  const eyes=o(29,26,5,'white',2.5)+o(46,26,5,'white',2.5)+o(30,26,2.5,'#17284d',0)+o(47,26,2.5,'#17284d',0);
  const drawings={
    level:star(32,30,1.38)+gleam(27,13),
    gold:medal,
    cup:p('M16 14H5Q4 34 23 33M48 14H59Q60 34 41 33','sun',4)+p('M16 7H48Q48 37 36 39V46H44L48 56H16L20 46H28V39Q16 37 16 7Z','sun',4)+star(32,22,.5,'paper')+gleam(20,11),
    gift:g('rotate(-9 32 32)',p('M31 20Q7 20 11 10T31 18Q42 -3 51 9T31 20Z','ruby',4)+p('M10 27H54V54Q54 58 49 58H15Q10 58 10 53Z','ruby',4)+p('M7 18H57Q60 18 60 21V31H4V21Q4 18 7 18Z','sun',4)+p('M25 18H39V58H25Z','sun')+p('M11 22H21V25H11Z','white',0)+star(32,37,.53,'paper')+gleam(14,36)),
    pass:g('rotate(-17 32 32)',p('M5 12H59V25C50 25 50 39 59 39V52H5V39C14 39 14 25 5 25Z','grape',4)+p('M46 15V22M46 28V35M46 41V49','none',2.8)+star(27,31,.76)+gleam(11,17)),
    tee:g('rotate(9 32 32)',p('M22 8Q31 21 42 8L52 12 61 26 51 34 47 30V55Q47 58 43 58H20Q16 58 16 55V30L12 34 3 26 12 12Z','blue',4)+p('M20 9Q32 29 44 9L40 6Q32 14 24 6Z','paper',2.6)+star(32,36,.59)+gleam(13,15)),
    tasks:g('rotate(11 32 32)',p('M16 10H48Q54 10 54 17V51Q54 58 48 58H16Q10 58 10 52V16Q10 10 16 10Z','sun',4)+p('M16 17H48V51H16Z','paper',2)+p('M21 16V8H26Q32-1 38 8H43V16Z','blue')+p('M22 33 28 29 32 34 44 22 49 28 32 45Z','leaf',3)),
    bag:p('M20 24V16C20 0 44 0 44 16V24','none',6)+p('M12 19H52L57 56H7Z','ruby',4)+star(32,36,.7)+gleam(16,22),
    app:p('M13 5H51V59H13Z','blue',4)+p('M28 16H36V28H44L32 41 20 28H28Z','white')+o(32,51,3,'white',1),
    book:g('rotate(-10 32 32)',p('M8 10Q8 6 15 6H54V53H12Q8 53 8 48Z','ruby',4)+p('M14 46H54V57H14Q6 52 14 46Z','paper')+p('M18 8V44')+star(36,25,.62)),
    globe:o(32,32,26,'blue',4)+p('M6 32H58M32 6C14 14 14 49 32 58C50 49 50 14 32 6M11 17Q32 24 53 17M11 47Q32 40 53 47','none',3)+gleam(14,14),
    pen:p('M7 57 10 41 45 6Q48 3 53 8L58 14Q60 16 55 21L23 54Z','sun',5)+p('M10 41 23 54 7 57Z','paper')+p('M37 14 50 27'),
    play:p('M14 11Q14 1 23 6L56 27Q63 32 56 37L23 58Q14 63 14 53Z','#fff',5),
    swap:p('M6 24H52L39 11M58 40H12L25 53','none',8),
    friends:o(45,22,11,'sun',4)+p('M57 52H27Q25 33 44 33Q60 33 60 47Q60 52 57 52Z','sun',4)+o(23,20,14,'paper',4)+p('M10 57Q0 57 5 46Q9 34 23 34Q39 34 42 46Q46 57 37 57Z','paper',4),
    classic:p('M11 30Q14 46 33 41C6 41 14 7 36 7C64 7 64 40 45 41C56 51 44 59 27 57Q0 55 11 30Z','leaf',4)+eyes+p('M34 33Q37 37 41 33','none',2.5)+gleam(23,14),
    crown:p('M5 57H38M3 48H22','none',4)+g('translate(6 -3) scale(.92)',crown),
    control:o(32,32,26,'ruby',4)+o(32,32,18,'paper')+o(32,32,9,'ruby')+p('M32 32 52 12M42 22V13L53 3V12H62L51 22Z','blue'),
    team:g('translate(64 0) scale(-1 1)',sword)+sword,
    duel:p('M30 6 3 31 30 57Z','ruby',4)+p('M34 6 61 31 34 57Z','blue',4)+p('M32 5H44L33 26H46L21 59 28 36H17Z','sun'),
    escape:p('M4 20H23M7 32H32M3 44H21','none',5)+p('M25 6 59 32 25 58 34 32Z','ruby',4)+p('M12 16 31 32 12 48 17 32Z','sun'),
  };
  drawings.frenzy=drawings.gift;
  drawings.flag=g('rotate(12 32 32)',p('M15 9V58','none',7)+p('M15 10C35 -1 39 24 59 10V39C35 53 37 24 15 38Z','ruby',3.5)+star(35,24,.46,'sun')+o(15,8,5,'sun',3));
  drawings.invite=p('M15 32 48 13M15 32 48 51','none',6)+o(15,32,10,'blue',4)+o(48,13,10,'leaf',4)+o(48,51,10,'sun',4);
  // Bright edge lights and distinct silhouettes keep the quantities readable even at 36px.
  const glint=(x,y,k=1)=>g('translate('+x+' '+y+') scale('+k+')',p('M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9Z','#fffbd0',0));
  const side=p('M-17-6Q0 2 17-6V0C16 9-16 9-17 0Z','sun',1.9)+p('M-11-2V3M-7-1V4M7-1V4M11-2V3','none',1.25);
  const pile=(x,y,n,k=1)=>g('translate('+x+' '+y+') scale('+k+')',
    Array.from({length:n},(_,i)=>g('translate(0 '+(-i*5.35)+')',side)).join('')+
    g('translate(0 '+(-n*5.35)+') scale(1 .37)',o(0,0,17,'#ffef77',2.4)+o(0,0,12,'#ffb321',1.5)+star(0,0,.44,'#fff39a')));
  const face=(x,y,k,a=-20)=>g('translate('+x+' '+y+') rotate('+a+') scale('+k+')',
    o(1,3,19,'#e27b12',2.5)+o(0,0,19,'sun',2.4)+o(0,0,14,'#ffaf15',1.4)+star(0,-1,.62,'#fff793')+gleam(-10,-14));
  drawings.coins1=face(32,31,1.02)+glint(47,15);
  drawings.coins2=face(25,26,.88)+face(41,37,.91,14)+glint(44,18);
  drawings.coins3=pile(26,43,4)+face(43,39,.78,16)+glint(18,19);
  drawings.coins4=pile(22,42,5)+pile(41,47,3,.96)+face(25,42,.7)+glint(29,13);
  drawings.coins5=pile(20,37,4,.9)+pile(40,41,6,.96)+pile(25,49,3,.95)+face(46,43,.72,9)+glint(33,9)+glint(15,30,.7);
  const purse=p('M22 22 15 10Q15 6 25 9Q28 0 40 6Q53 0 50 10L43 22C58 33 62 54 44 56Q4 64 9 42Q11 30 22 22Z','ruby',3)+
    p('M26 18 24 12M37 16 40 10M19 21Q32 18 45 21L44 26Q31 24 20 26Z','sun',2.5)+
    p('M22 24Q7 23 10 30Q14 36 22 24Q14 37 20 37Q26 37 22 24Z','sun',2.4)+star(33,39,.61)+gleam(45,33);
  drawings.coins6=g('rotate(7 32 32)',purse)+pile(17,50,3,.76)+face(49,47,.6,18)+glint(14,16);
  drawings.chest=g('rotate(-7 32 32)',
    p('M6 31 8 53Q8 57 13 57H52Q56 57 56 53L58 31Z','ruby',3)+
    p('M4 31V23Q4 10 16 10H48Q60 10 60 23V31Z','ruby',3.3)+
    p('M9 19Q13 12 51 15Q42 15 9 21Z','#ffbbb6',0)+
    p('M10 29V20Q11 10 16 10H22Q18 14 18 21V29ZM46 29V20Q46 13 42 10H49Q55 11 54 21V29Z','sun',2)+
    p('M10 31H17V53H47V31H55L54 57H10ZM4 27H60V35H4Z','sun',2.5)+
    p('M24 27H40L42 39 32 46 22 39Z','sun',2.2)+o(32,34,3,'#182452',0)+p('M32 34 34 40H30Z','#182452',0)+gleam(14,14))+
    glint(51,11)+glint(8,44);
  drawings.lock=p('M18 31V22C18 1 46 1 46 22V31','none',8)+p('M13 24H51Q56 24 56 29V52Q56 58 50 58H14Q8 58 8 52V29Q8 24 13 24Z','sun',5)+o(32,39,5,'#142346',0)+p('M32 39 35 50H29Z','#142346',0);
  drawings.check=o(32,32,29,'leaf',4)+p('M14 31 27 44 50 19','none',11)+
    '<path d="M14 31 27 44 50 19" fill="none" stroke="white" stroke-width="7"/>';
  drawings.clock=o(32,32,28,'paper',4)+p('M32 15V33L44 39','none',6);
  const sprite = document.createElementNS('http://www.w3.org/2000/svg','svg');
  sprite.setAttribute('width','0');sprite.setAttribute('height','0');sprite.style.position='absolute';
  sprite.setAttribute('aria-hidden','true');
  sprite.innerHTML='<defs>'+defs+Object.entries(drawings).map(([id,d]) =>
    '<symbol viewBox="0 0 64 64" id="ic-'+id+'"><g stroke="#162549" stroke-linejoin="round" stroke-linecap="round">'+d+'</g></symbol>').join('')+'</defs>';
  document.body.prepend(sprite);
})();
