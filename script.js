// Projects
$('#projectsList li').each(function(index){
    var $this = $(this);

    w.$ani.setSMAnim([
      TweenMax.from($this, 0.4,{opacity:0,ease: Power1.easeOut}),
      TweenMax.fromTo($(this).find('.reveler'), 1.8,{x: "100%"}, {x: "-100%",ease: Expo.easeOut}),
      TweenMax.fromTo($this.find('article'), 1.3, {y: "100%"},{delay:0.3,y: "0%",ease: Expo.easeInOut})
    ],
    this,
    "onEnter",
    0);
});
