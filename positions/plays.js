/* Hockey Positions: play data.
   Rink in feet. x runs the length of the ice (-100 to 100), y runs across (-42.5 to 42.5).
   Your team always attacks toward +x. Your net is at x = -89, theirs at x = +89.
   Left and right are the sides your wingers play on: left (+y) and right (-y).
   Each play has 4 snapshots (frames). Every position answers 3 decisions.
   The best answer for a decision always sends you to your spot in the next frame.
   Choices: [grade, text, coach tip]. Grades: "best", "good", "risky". Write best first; the app shuffles them.
   Optional look:[...] aims your eyes at teammates or opponents by key, "puck", or "net" (their net).
   A text can be {L:"...", R:"..."} when the answer depends on which way the player shoots. */

const POSITIONS = [
  {id:"C",  name:"Center",        short:"C",  blurb:"Helps everywhere: low in your zone, up the middle, and on the forecheck."},
  {id:"LW", name:"Left Wing",     short:"LW", blurb:"Plays the left side: boards on the breakout, net front and slot in their zone."},
  {id:"RW", name:"Right Wing",    short:"RW", blurb:"Plays the right side: boards on the breakout, net front and slot in their zone."},
  {id:"LD", name:"Left Defense",  short:"LD", blurb:"Guards the left side and the front of your net, and holds the left point."},
  {id:"RD", name:"Right Defense", short:"RD", blurb:"Guards the right side and the front of your net, and holds the right point."}
];

const PLAYS = [
/* ===================================================================== */
{
  id:"breakout", name:"Breaking out of your zone", zone:"Your zone",
  intro:"The other team dumps the puck into your zone. It is rolling around the boards behind your net toward the right corner. Your team needs to get it out.",
  end:"Clean breakout! Your team carried the puck out of your zone.",
  frames:[
    {puck:[-94,-14], has:null,
     us:{G:[-86,0], LD:[-78,14], RD:[-76,-12], C:[-60,4], LW:[-56,30], RW:[-58,-28]},
     them:{G:[86,0], F1:[-66,-6], F2:[-50,22], F3:[-40,-10], D1:[-27,20], D2:[-27,-18]}},
    {puck:[-92,-31], has:"RD",
     us:{G:[-86,-2], LD:[-84,-6], RD:[-91,-28], C:[-76,-14], LW:[-68,37], RW:[-68,-39]},
     them:{G:[86,0], F1:[-82,-22], F2:[-58,16], F3:[-52,-12], D1:[-28,22], D2:[-30,-20]}},
    {puck:[-67,-39], has:"RW",
     us:{G:[-86,0], LD:[-78,0], RD:[-84,-28], C:[-58,-16], LW:[-50,32], RW:[-67,-38]},
     them:{G:[86,0], F1:[-80,-24], F2:[-60,10], F3:[-52,-22], D1:[-30,20], D2:[-46,-35]}},
    {puck:[-24,-14], has:"C",
     us:{G:[-86,0], LD:[-50,10], RD:[-48,-18], C:[-24,-12], LW:[-20,30], RW:[-30,-36]},
     them:{G:[86,0], F1:[-70,-20], F2:[-48,4], F3:[-40,-22], D1:[-12,18], D2:[-42,-37]}}
  ],
  q:{
    C:[
      {q:"The puck is going around the boards to the right corner, and your right D is going to get it. You are the center. What do you do?",
       c:[["best","Swing low on the puck side to give your D a short pass","Coming low gives your D an easy pass if the forechecker gets close. Centers help down low in their own zone."],
          ["good","Stay in the middle of the slot","That keeps the slot covered, but your D has nobody close to pass to. Coming low on the puck side gives a short, safe pass."],
          ["risky","Leave the zone early and wait for a long pass","Leaving early means your D has nobody close, and a long pass is easy to pick off. Help low first, then go."]]},
      {q:"Your D has the puck in the corner, and a forechecker is coming. Your right wing is open on the boards. What do you do?",
       c:[["best","Skate up through the middle so your winger can pass to you","Moving up the middle gives your winger a pass option as soon as they get the puck. Always give the puck carrier someone to pass to."],
          ["good","Stay down low near your D","That helps if your D gets stuck, but the puck is about to go up the boards. Get ahead of it in the middle."],
          ["risky","Skate to the red line and wait","That is too far for a safe pass, and it leaves your teammates with no help. Stay close enough to support."]]},
      {q:"Your right wing has the puck on the boards, and their D is coming down hard at him. What do you do?",
       c:[["best","Get open in the middle with your stick on the ice and call for the puck","When their D comes down the boards, the middle opens up. Your stick on the ice tells your winger where to pass."],
          ["good","Skate toward your winger to help on the boards","Helping can win the puck back, but it bunches you up. Staying open in the middle gives an easier way out."],
          ["risky","Stop and watch","If you stop, your winger has no option and gets trapped. Keep your feet moving and get open."]]}
    ],
    LW:[
      {q:"The puck is going around the boards to the right corner, away from your side. You are the left wing. What do you do?",
       c:[["best","Go to the left boards near the hash marks and face the play","That is your breakout spot. It gives your D a pass option on your side. Wingers set up on the boards for the breakout."],
          ["good","Go to the front of your net","That covers the net, but your D are already there. On a breakout, wingers get to the boards so the D has someone to pass to."],
          ["risky","Leave the zone early for a long pass","Leaving early leaves your team short in your zone, and a long pass is hard to make. Get to your spot on the boards first."]]},
      {q:"Your D has the puck in the right corner, and your right wing is open on the boards. What do you do?",
       c:[["best","Start moving up your side of the ice","Once the puck goes up the other side, you want to be moving up ice and ready for a pass across."],
          ["good","Stay still in your spot on the boards","Staying put is okay, but moving with the play makes you a better option when the puck comes up."],
          ["risky","Skate over to the right corner to help","Then everyone is on one side, and nobody is open on yours. Keep your team's width."]]},
      {q:"Your right wing has the puck on the boards, and their D is coming at him. What do you do?",
       c:[["best","Skate up your side and stay wide near the blue line","Staying wide spreads out their players and gives your team a pass across the ice."],
          ["good","Come across toward the puck to help","That can help in a tight spot, but it takes away your team's width. Staying wide gives more space."],
          ["risky","Stay back deep in your own zone","The puck is leaving the zone, so go with it. Staying deep leaves the rush a player short."]]}
    ],
    RW:[
      {q:"The puck is going around the boards to the right corner. Your D is going to get it. You are the right wing. What do you do?",
       c:[["best","Get to the right boards at the hash marks, facing the puck","That is your breakout spot. Facing the puck with your stick ready lets your D pass to you up the boards."],
          ["good","Go down into the corner to help your D","That can help win the puck, but then nobody is on the boards for the pass. Get to your spot so your D has an outlet."],
          ["risky","Skate to the blue line early","Too far. A pass from the corner to the blue line is long and easy to pick off. Stay at the hash marks."]]},
      {q:"Your D has the puck in the corner, and a forechecker is right on him. What do you do?",
       c:[["best","Stay on the boards with your stick on the ice, ready for the pass",
           {L:"Your stick on the ice shows your D the target. As a left shot, your forehand is on the boards side here, so catching a pass along the boards is easy.",
            R:"Your stick on the ice shows your D the target. As a right shot, your forehand is toward the middle here, so open your hips to take the pass, or let it come off the boards to you."}],
          ["good","Move off the boards toward the middle","The middle can work, but a pass across the middle of your own zone is risky. The boards are the safe spot."],
          ["risky","Turn and skate up ice before you have the puck","If you turn away, your D has nobody to pass to. Get the puck first, then go."]]},
      {look:["C","D2"], q:"You have the puck on the boards, and their D is coming down hard at you. What do you do?",
       c:[["best","Pass it quickly to your center in the middle","Their D left the blue line to come at you, so the middle is open. A quick pass beats the pressure."],
          ["good","Chip the puck off the boards past their D and skate after it","That is a safe play too, and it gets the puck out. A pass to an open center keeps control of the puck."],
          ["risky","Hold onto it and try to deke their D","Deking at your own blue line is risky. If you lose it, they are right in front of your net. Move the puck fast."]]}
    ],
    LD:[
      {q:"The puck is going around to the right corner, and your partner is going to get it. You are the left D. What do you do?",
       c:[["best","Move to the front of the net on the puck side and talk to your partner","You cover the net and help your partner by calling out \"man on\" or \"you have time.\""],
          ["good","Stay at the left post","That covers the net, but your partner can use your help closer to the puck. Move over and talk."],
          ["risky","Go into the corner with your partner","Two D in the same corner leaves the front of your net open. Let your partner go, and you cover the net."]]},
      {q:"Your partner has the puck in the corner with a forechecker on him. What do you do?",
       c:[["best","Stay in front near the net as a safe option","If your partner gets in trouble, they can bump it to you, and you are still guarding the net."],
          ["good","Go behind the net for a reverse pass","A reverse to the other side works well too. Just make sure someone is still covering the front."],
          ["risky","Skate up ice to join the rush","Too early. The puck is still in your zone. Help get it out first."]]},
      {q:"The puck is up on the boards with your right wing. What do you do?",
       c:[["best","Move up with the play and stay even with your partner","D move up together, so the team stays connected and nobody gets caught."],
          ["good","Stay near the net","That is safe, but staying back too long leaves a big gap. Move up once the puck leaves the corner."],
          ["risky","Jump ahead of the forwards into the rush","If the puck turns over, there is nobody back. Stay behind the play for now."]]}
    ],
    RD:[
      {q:"The puck is rolling around the boards into your corner. You are the right D. What do you do?",
       c:[["best","Go get the puck, and look over your shoulder to see who is coming","A shoulder check tells you how much time you have and where the forechecker is."],
          ["good","Wait in front of the net for the puck to come out","Waiting lets their forechecker get there first. The D on that side should go get it."],
          ["risky","Skate up ice to start the rush","Then nobody gets the puck, and they get a free chance in your zone. Win the puck first."]]},
      {look:["RW","C"], q:"You have the puck in the corner, and a forechecker is right on you. What do you do?",
       c:[["best","Pass it up the boards to your right wing","Your winger is waiting on the boards for this pass. Make it quick and hard up the wall."],
          ["good","Reverse it behind the net to your partner","That is a good play when the forechecker cuts off the boards. Here your winger is open, so go up the wall."],
          ["risky","Pass it up the middle of the slot","A pass through the middle of your own zone is the riskiest pass in hockey. If they pick it off, it is a scoring chance."]]},
      {q:"Your right wing has the puck on the boards. What do you do?",
       c:[["best","Follow up the ice behind the play","Following gives your team a safe pass back if they need it."],
          ["good","Stay in the corner","The puck has left, so move with it. Staying back leaves too big a gap."],
          ["risky","Skate hard to get ahead of the forwards","If you get ahead of the puck and it turns over, you are caught up ice. Stay behind the play."]]}
    ]
  }
},
/* ===================================================================== */
{
  id:"corner", name:"Puck battle in your corner", zone:"Your zone",
  intro:"Your right D is fighting an opponent for the puck in your right corner. Another opponent is heading to the front of your net, and one is open in the high slot.",
  end:"Puck out! Your team won the battle and chipped the puck out of your zone.",
  frames:[
    {puck:[-91,-31], has:null,
     us:{G:[-86,-2], LD:[-80,10], RD:[-88,-27], C:[-66,-6], LW:[-58,24], RW:[-60,-30]},
     them:{G:[86,0], F1:[-90,-33], F2:[-76,4], F3:[-58,8], D1:[-27,22], D2:[-27,-20]}},
    {puck:[-85,-23], has:"C",
     us:{G:[-86,-2], LD:[-80,1], RD:[-89,-30], C:[-84,-21], LW:[-61,6], RW:[-57,-35]},
     them:{G:[86,0], F1:[-91,-34], F2:[-78,5], F3:[-58,10], D1:[-28,22], D2:[-32,-24]}},
    {puck:[-58,-38], has:"RW",
     us:{G:[-86,0], LD:[-77,2], RD:[-87,-27], C:[-70,-14], LW:[-52,14], RW:[-58,-37]},
     them:{G:[86,0], F1:[-89,-30], F2:[-78,7], F3:[-60,12], D1:[-30,20], D2:[-43,-35]}},
    {puck:[-14,-30], has:null,
     us:{G:[-86,0], LD:[-60,2], RD:[-62,-16], C:[-26,-22], LW:[-30,14], RW:[-38,-36]},
     them:{G:[86,0], F1:[-72,-24], F2:[-64,4], F3:[-50,8], D1:[-20,20], D2:[-41,-38]}}
  ],
  q:{
    C:[
      {q:"Your right D is battling for the puck in the right corner. You are the center. What do you do?",
       c:[["best","Go down low to help your D win the puck","The center helps low in your own zone. Two of you against one wins the puck more often."],
          ["good","Cover the player in the high slot","Covering the slot matters, but your left wing can take that player. Your job is to help win the puck low."],
          ["risky","Leave the zone and wait for a pass","If you leave, your team is short in your zone and they can win the battle. Help first, then go."]]},
      {look:["RW"], q:"The puck pops loose to you near the corner. Your right wing is on the boards. What do you do?",
       c:[["best","Pass it up the boards to your right wing","Your winger is set up on the boards. A quick pass up the wall is the safe way out."],
          ["good","Skate it behind your net to the other side","That can work if the boards are blocked, but it takes time. Your winger is open now, so use the pass."],
          ["risky","Pass across the front of your own net","A pass across the front of your net can be picked off for an easy goal. Keep the puck on the outside."]]},
      {q:"Your right wing has the puck on the boards, and their D is coming down at him. What do you do?",
       c:[["best","Skate hard up the middle to chase a chip into the neutral zone","If your winger chips it past their D, you can be first to the puck."],
          ["good","Stay back to help your D","Your D are okay now. Getting up ice to support the puck is your job."],
          ["risky","Stop and watch the boards","Standing still means you will be too late. Keep your feet moving."]]}
    ],
    LW:[
      {q:"The puck is in the far corner, and their player is open in the high slot. You are the left wing. What do you do?",
       c:[["best","Drop into the high slot to cover their open player","The winger on the far side covers the high slot so the other team cannot get an easy shot."],
          ["good","Stay out on your boards near their D","Covering their D is part of your job, but the player in the slot is more dangerous. Cover the slot first."],
          ["risky","Leave the zone for a long pass","That leaves their best shooting spot open. Stay and defend until your team has the puck."]]},
      {q:"Your center gets the loose puck near the corner. What do you do?",
       c:[["best","Stay with your player in the slot until the puck is out","Until the puck leaves your zone, the slot still needs covering."],
          ["good","Start skating up ice right away","Getting ready to go is good, but leaving too soon frees up their player in the slot. Wait one more second."],
          ["risky","Skate to the corner to get the puck too","Your center already has it. Going there pulls you out of the slot and bunches everyone up."]]},
      {q:"Your right wing has the puck on the boards. What do you do?",
       c:[["best","Skate up the middle of the ice to give a pass option","Now that your team has the puck, get up ice and give an option."],
          ["good","Stay in the slot","Your team has the puck now, so it is time to help on offense. Move up ice."],
          ["risky","Skate toward the puck carrier on the boards","That crowds your winger and takes away a pass option. Get open in your own lane."]]}
    ],
    RW:[
      {q:"Your D is battling for the puck in the right corner. You are the right wing. What do you do?",
       c:[["best","Stay on the boards at the top of the circle","That spot covers their D at the point and puts you in place for a pass up the boards."],
          ["good","Go down into the corner to help","Helping can work, but your center is coming low. If you go too, their D at the point is wide open."],
          ["risky","Skate to the red line","Leaving early gives their D an easy shot. Stay until your team has the puck."]]},
      {q:"Your center gets the loose puck in the corner. What do you do?",
       c:[["best","Get open on the boards with your stick on the ice, facing the puck",
           {L:"Show your center the target. As a left shot, your forehand is on the boards side here, so a pass along the boards comes right to it.",
            R:"Show your center the target. As a right shot, your forehand is toward the middle here, so open up your hips to take the pass."}],
          ["good","Move to the middle of the ice","The middle is riskier in your own zone. The boards are the safer place for a pass."],
          ["risky","Turn and skate up ice before you have the puck","Wait until you have the puck. If you turn away now, your center has no pass."]]},
      {look:["C","D2"], q:"You have the puck on the boards. Their D is coming down hard at you, and your center is still low in your zone. What do you do?",
       c:[["best","Chip the puck off the boards past their D","When their D comes down, a chip past them gets the puck out, and your center can chase it."],
          ["good","Pass to your center in the middle","Your center is still low and behind you, so that pass is hard to make. With pressure this close to your net, the chip is the safe play."],
          ["risky","Try to beat their D one-on-one at your blue line","Losing the puck here gives them a chance right in front of your net. Get it out first."]]}
    ],
    LD:[
      {q:"Your partner is battling in the right corner, and their forward is going to the front of your net. You are the left D. What do you do?",
       c:[["best","Cover the player in front of your net","The D who is not in the battle protects the front of the net."],
          ["good","Stay at the left post","That is close, but their player in front is still open. Get your body between them and the net."],
          ["risky","Go to the corner to help your partner","Then nobody covers the front of your net. The center is the one who helps low."]]},
      {q:"The puck pops loose to your center. What do you do?",
       c:[["best","Stay with your player in front until the puck is out","Keep them away from your net until the puck leaves the zone."],
          ["good","Turn and get ready to go up ice","Get ready, but don't leave your player yet. The puck is still in your zone."],
          ["risky","Leave your player and chase the puck","Chasing the puck leaves their player alone in front of your net."]]},
      {q:"Your right wing has the puck on the boards, heading out. What do you do?",
       c:[["best","Move up with the play, staying behind the puck","Move up as a pair with your partner, staying behind the puck."],
          ["good","Stay in front of your net","Your team has the puck now, so move up. Staying back leaves a gap."],
          ["risky","Rush ahead of the forwards","If the puck turns over, nobody is back. Stay behind the play."]]}
    ],
    RD:[
      {look:["puck","F1"], q:"You are battling for the puck in the right corner. You are the right D. What do you do?",
       c:[["best","Get your body on their player and your stick on the puck, and keep them on the boards","Body first, then the puck. Pinning them on the boards lets a teammate pick up the puck."],
          ["good","Back off and go to the front of your net","Covering the net is safe, but then they have the puck with time. Win the battle with your center's help."],
          ["risky","Reach in with just your stick from far away","Reaching lets them skate right past you. Get close and use your body."]]},
      {q:"The puck squirts loose to your center. What do you do?",
       c:[["best","Keep holding your player so he can't chase the puck","Keep their forward out of the play until your center moves the puck."],
          ["good","Skate up ice right away","Too soon. The puck is still in your zone. Make sure your player is not free first."],
          ["risky","Go after the puck too","Your center has it. If you leave your player, he is free to steal it back."]]},
      {q:"Your right wing has the puck on the boards. What do you do?",
       c:[["best","Move up behind the play","Following the play keeps you close enough to help."],
          ["good","Stay in the corner","The puck is leaving, so move with it."],
          ["risky","Skate ahead to join the rush","Stay behind the puck. If it turns over, you need to be back."]]}
    ]
  }
},
/* ===================================================================== */
{
  id:"cycle", name:"Cycling in their zone", zone:"Their zone",
  intro:"Your right wing has the puck in their right corner, and their D is on his back. Your team wants to keep the puck and create a scoring chance.",
  end:"Goal on the rebound! The cycle kept the puck, and traffic in front made the goal.",
  frames:[
    {puck:[88,-31], has:"RW",
     us:{G:[-86,0], LD:[30,20], RD:[30,-24], C:[76,-18], LW:[72,14], RW:[87,-29]},
     them:{G:[86,0], D1:[84,6], D2:[83,-25], F1:[74,-12], F2:[40,-20], F3:[42,16]}},
    {puck:[89,-33], has:"C",
     us:{G:[-86,0], LD:[30,6], RD:[30,-33], C:[88,-31], LW:[84,3], RW:[76,-38]},
     them:{G:[86,0], D1:[84,6], D2:[81,-28], F1:[74,-14], F2:[39,-25], F3:[41,12]}},
    {puck:[32,-30], has:"RD",
     us:{G:[-86,0], LD:[30,5], RD:[31,-31], C:[82,-24], LW:[84,3], RW:[72,-10]},
     them:{G:[86,0], D1:[84,6], D2:[80,-24], F1:[75,-14], F2:[38,-26], F3:[40,10]}},
    {puck:[88,1], has:null,
     us:{G:[-86,0], LD:[30,4], RD:[32,-29], C:[83,-10], LW:[85,2], RW:[79,-4]},
     them:{G:[87,0], D1:[84,7], D2:[80,-18], F1:[74,-10], F2:[37,-24], F3:[40,8]}}
  ],
  q:{
    C:[
      {q:"Your right wing is protecting the puck in their right corner with their D on him. You are the center. What do you do?",
       c:[["best","Swing down low behind your winger to pick up the puck","That is the cycle. Your winger leaves the puck behind, and you skate onto it with speed."],
          ["good","Go to the front of their net","The net front is important, but your left wing is going there. Supporting low keeps the cycle going."],
          ["risky","Stand still in the slot and wait","If you stand still, their players can cover you easily. Keep moving to support the puck."]]},
      {look:["RD"], q:"You have the puck down low near the corner. Your right D is open at the point. What do you do?",
       c:[["best","Pass it up to your D at the point","Getting the puck to the point sets up a shot with traffic in front."],
          ["good","Cycle it again up the boards","Cycling again keeps the puck, and that is fine. The open D gives you a chance to shoot now."],
          ["risky","Try to deke through two players to the net","Two defenders is a lot. Move the puck to the open teammate instead."]]},
      {q:"Your D is about to shoot from the point. What do you do?",
       c:[["best","Go to the net from the side for a rebound","Shots from the point create rebounds. Get to the net with your stick on the ice."],
          ["good","Stay down low near the corner","If the shot is blocked you can help, but you have a better chance to score at the net."],
          ["risky","Skate out to the blue line","That takes you away from the rebound. Go to the net."]]}
    ],
    LW:[
      {q:"Your right wing has the puck in their right corner. You are the left wing. What do you do?",
       c:[["best","Go to the front of their net with your stick on the ice","A player in front blocks the goalie's view and is ready for a pass or a rebound."],
          ["good","Go to the far post","The far post can work for passes across, but the net front makes it harder for the goalie to see."],
          ["risky","Go into the corner too","Three players in one corner bunches everyone up and leaves the net open."]]},
      {q:"Your center has the puck down low. What do you do?",
       c:[["best","Stay in front and screen the goalie","Stay there and keep your stick on the ice. The puck will come to the net."],
          ["good","Pop out to the side for a pass","Getting open can work, but leaving the net means nobody blocks the goalie's view."],
          ["risky","Leave the net to chase the puck","Chasing takes you away from where goals are scored."]]},
      {q:"Your D is about to shoot from the point. What do you do?",
       c:[["best","Stay in front with your stick on the ice for a tip or rebound","Most goals in youth hockey come from rebounds and tips in front of the net."],
          ["good","Move to the side of the net","The side can get rebounds, but in front you also block the goalie's view."],
          ["risky","Skate out of the way, away from the net","Stay in front. Just turn so the shot can get through, and keep your stick ready."]]}
    ],
    RW:[
      {look:["C","RD"], q:"You have the puck in their right corner, and their D is on your back. What do you do?",
       c:[["best","Protect the puck, skate up the boards, and leave it behind for your center","That is the cycle. Protecting the puck and leaving it for your center keeps your team in control."],
          ["good","Pass it to your D at the point","That is okay, but their winger is covering the point. The cycle to your center is safer here."],
          ["risky","Throw it blindly to the front of the net","A blind pass usually goes to the other team. Keep the puck until you have a good option."]]},
      {q:"Your center picked up the puck behind you. What do you do?",
       c:[["best","Get open in the high slot","The high slot is a great place for a shot or a pass."],
          ["good","Stay on the boards","That gives your center a short option, but the slot is more dangerous for the goalie."],
          ["risky","Leave the zone","Your team has the puck. Stay in the zone and get open."]]},
      {q:"Your D is about to shoot from the point. What do you do?",
       c:[["best","Drive to the net for a rebound","Go to the net with your stick on the ice. Rebounds win games."],
          ["good","Stay in the high slot for a pass","If your D passes instead, you are open. But once the shot goes, go to the net."],
          ["risky","Skate back to the blue line","Your partner D is already covering high. Go to the net."]]}
    ],
    LD:[
      {q:"Your right wing has the puck in their right corner. You are the left D at the blue line. What do you do?",
       c:[["best","Slide toward the middle of the blue line","That gives a pass option and helps you get back if they take the puck."],
          ["good","Stay wide on your side","Staying wide is okay, but sliding toward the middle covers more ice if the puck comes out."],
          ["risky","Leave the blue line and go to the net","If you leave, nobody covers back. Stay at the blue line."]]},
      {q:"Your center has the puck down low, and your partner is open at the right point. What do you do?",
       c:[["best","Stay in the middle of the blue line as the safe option","You are the safety. If the puck comes out, you are there."],
          ["good","Move back to your side","Okay, but the middle is a better spot to cover and to get a pass."],
          ["risky","Skate deep into the zone","If both D go deep, a turnover becomes a breakaway."]]},
      {q:"Your partner is about to shoot from the point. What do you do?",
       c:[["best","Stay high in the middle in case they get the puck","Someone has to stay back. That is you."],
          ["good","Get ready for a pass across","Good thinking if the shooting lane is blocked. Be ready, but stay high."],
          ["risky","Go to the net for a rebound","The forwards are at the net. If you go too, nobody is back."]]}
    ],
    RD:[
      {q:"Your right wing has the puck in the corner on your side. You are the right D. What do you do?",
       c:[["best","Hold the right point, ready to keep the puck in","If the puck comes up the boards, you keep it in the zone."],
          ["good","Slide to the middle","Your partner is taking the middle. Stay on your side to keep the puck in."],
          ["risky","Skate deep into the corner","That leaves the point open, and a clear goes right out."]]},
      {q:"Your center has the puck down low and looks up at you. What do you do?",
       c:[["best","Get open with your stick on the ice for a pass","Show the target and be ready to shoot."],
          ["good","Move to the middle of the blue line","Your partner is already there. Staying on your side keeps the passing lane open."],
          ["risky","Skate deep toward the net","Then your team has nobody at the point. Stay up and be the shooter."]]},
      {look:["net"], q:"You have the puck at the point, and their winger is coming at you. What do you do?",
       c:[["best","Shoot low and hard at the net for a tip or rebound","Low shots get through and make rebounds. Your teammates are in front."],
          ["good","Pass across to your partner","That moves the goalie and can open a lane. A quick low shot is the best choice here."],
          ["risky","Shoot high over everyone's heads","High shots often miss the net or get caught. Keep it low and on net."]]}
    ]
  }
},
/* ===================================================================== */
{
  id:"forecheck", name:"Forechecking in their zone", zone:"Their zone",
  intro:"Your team just dumped the puck into their left corner. Their D is skating back to get it. Your team wants to win the puck back.",
  end:"Goal from the slot! Your forecheck forced a turnover, and your team made them pay.",
  frames:[
    {puck:[92,30], has:null,
     us:{G:[-86,0], LD:[24,22], RD:[24,-18], C:[54,4], LW:[60,30], RW:[48,-26]},
     them:{G:[86,0], D1:[80,18], D2:[82,-12], F1:[64,6], F2:[58,-20], F3:[52,26]}},
    {puck:[87,27], has:null,
     us:{G:[-86,0], LD:[28,24], RD:[28,-14], C:[78,16], LW:[83,30], RW:[64,-2]},
     them:{G:[86,0], D1:[89,31], D2:[84,-8], F1:[70,10], F2:[64,-18], F3:[58,30]}},
    {puck:[84,22], has:"C",
     us:{G:[-86,0], LD:[30,24], RD:[30,-2], C:[84,21], LW:[88,28], RW:[66,-4]},
     them:{G:[86,0], D1:[89,32], D2:[82,-4], F1:[74,8], F2:[66,-14], F3:[60,28]}},
    {puck:[88,0], has:null,
     us:{G:[-86,0], LD:[32,18], RD:[30,-2], C:[84,20], LW:[82,6], RW:[68,-4]},
     them:{G:[87,2], D1:[88,28], D2:[82,-2], F1:[72,4], F2:[67,-10], F3:[60,24]}}
  ],
  q:{
    LW:[
      {q:"Your team dumped the puck into their left corner, and their D is going to get it. You are the left wing and the closest forward. What do you do?",
       c:[["best","Skate hard at their D and angle him toward the boards","As the first forward in, you take away his time and space. Coming at an angle steers him into the boards."],
          ["good","Skate straight at the puck as fast as you can","Speed is good, but coming straight lets the D turn the other way. Come in at an angle to steer him to the boards."],
          ["risky","Wait at the top of the circle","Waiting gives their D lots of time to make an easy pass. The first forward goes in hard."]]},
      {look:["puck","D1"], q:"You have their D pinned on the boards, and the puck is right at your feet. What do you do?",
       c:[["best","Keep your body on him and your stick on the puck","Stay strong. Your center is coming to pick up the loose puck."],
          ["good","Try to poke the puck away from a distance","A poke can work, but backing off lets him get free. Keep the pin."],
          ["risky","Skate away to the front of the net","If you leave, their D gets the puck back with time to pass."]]},
      {q:"Your center has the puck in the corner. What do you do?",
       c:[["best","Go to the front of the net for a rebound","Your center is moving the puck. Get to the net."],
          ["good","Stay in the corner to support","Support is good, but the net is where goals happen. Get there."],
          ["risky","Skate back to your own zone","Your team has the puck in their zone. Stay on offense."]]}
    ],
    C:[
      {q:"Your left wing is chasing their D into the left corner. You are the center. What do you do?",
       c:[["best","Follow in as the second forward, ready for a loose puck","The second forward supports the first one and picks up loose pucks."],
          ["good","Go to the front of their net","The net front is a good spot later. Right now, support the forecheck so the puck stays in."],
          ["risky","Go to the exact same spot as your winger","Two players in the same spot makes it easy for them to get away. Stay a few strides behind."]]},
      {q:"The puck is loose near the boards where your winger pinned their D. What do you do?",
       c:[["best","Pick up the loose puck","Your winger did the work. Now you grab the puck."],
          ["good","Wait in front of the net for a pass","Your winger is tied up and can't pass. Go get the puck."],
          ["risky","Stay out by the blue line","Too far. The second forward needs to be close to the puck."]]},
      {look:["RW"], q:"You have the puck in the corner, and your right wing is open in the slot. What do you do?",
       c:[["best","Pass quickly to your teammate in the slot","A quick pass to the slot catches their team out of position."],
          ["good","Skate it behind the net","Going behind the net is okay to look for a play, but your teammate is open right now."],
          ["risky","Shoot from the bad angle in the corner","Shots from the corner almost never score. Find the open player."]]}
    ],
    RW:[
      {q:"Your left wing is chasing the puck into the left corner, and your center is following. You are the right wing. What do you do?",
       c:[["best","Stay high in the slot as the third forward","The third forward stays high to cover the middle and to be open for a pass."],
          ["good","Go to the far corner","The far side is covered by their D. Stay high in the middle where you can help both ways."],
          ["risky","Chase the puck too","If all three forwards chase, the other team can pass right past all of you."]]},
      {q:"Your winger has their D pinned in the corner. What do you do?",
       c:[["best","Find open ice in the slot and get your stick ready","When your team wins the puck, you will be open for a shot."],
          ["good","Move to the side boards","The boards are safe, but the slot is where you can score."],
          ["risky","Go into the corner to help","Two of your teammates are already there. Stay open in the slot."]]},
      {q:"Your center passes you the puck in the slot. What do you do?",
       c:[["best","Shoot quickly",
           {L:"A quick shot from the slot is the best chance to score. As a left shot, the pass from the left side comes to your forehand, so you can shoot right away.",
            R:"A quick shot from the slot is the best chance to score. As a right shot, the pass from the left side comes to your backhand side, so open up early and get your stick ready."}],
          ["good","Hold it and look for another pass","Holding gives their players time to block you. Shoot when you are open in the slot."],
          ["risky","Skate the puck back to the blue line","You are in the best scoring spot. Shoot!"]]}
    ],
    LD:[
      {q:"Your forwards are going into their left corner. You are the left D. What do you do?",
       c:[["best","Stay at the blue line on your side, ready to keep the puck in","If they try to clear the puck up your side, you keep it in."],
          ["good","Back off toward the red line","That is safe, but it lets them clear the puck easily. Hold the blue line."],
          ["risky","Skate deep to help the forecheck","If you go deep, nobody is back when they get the puck out."]]},
      {q:"The puck is loose in the corner on your side. What do you do?",
       c:[["best","Hold the blue line and keep the puck in if they try to clear it","Stay ready. Your forwards are working to win it."],
          ["good","Drift back toward center ice","That is safe, but staying at the line keeps more pressure on."],
          ["risky","Pinch deep into the corner","Three of your players in one corner leaves their whole team free if they get it out."]]},
      {q:"Your center has the puck in the corner. What do you do?",
       c:[["best","Stay at the blue line, ready for a pass or a loose puck","You are both a pass option and the safety."],
          ["good","Slide all the way across to the other side","That leaves your side open. Stay near your spot."],
          ["risky","Skate to the net","The forwards are there. You need to stay back."]]}
    ],
    RD:[
      {q:"Your forwards are going into their left corner, on the far side. You are the right D. What do you do?",
       c:[["best","Hold the blue line and be ready to move to the middle","With the puck on the far side, you get ready to cover the middle."],
          ["good","Go to the far side to help your partner","Your partner has that side. If you both go there, your side is open."],
          ["risky","Skate deep to forecheck","If you go deep, a clear past you becomes a breakaway."]]},
      {q:"Their D is pinned in the far corner. What do you do?",
       c:[["best","Slide to the middle of the blue line","The middle is the best spot to cover a turnover and to keep pucks in."],
          ["good","Stay wide on your side","Okay, but the middle covers more ice."],
          ["risky","Go to the net","Stay back. The forwards have the net."]]},
      {q:"Your center has the puck, and your right wing is open in the slot. What do you do?",
       c:[["best","Stay in the middle, ready for a loose puck","If the shot is blocked, you are there to keep it in."],
          ["good","Move back to your side","Okay, but the middle is better right now."],
          ["risky","Skate in toward the net","If both D go in and the puck turns over, it is a breakaway."]]}
    ]
  }
}
];
