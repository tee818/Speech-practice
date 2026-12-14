/* Phrase bank for the Phrases tab.
   One phrase per line: phrase | meaning | example | feeling tags | a plain formal version | where it comes from | note (optional)
   Where it comes from:
     AAVE  = African American English, meaning checked against linguistics references (Wikipedia's AAVE article, dictionary.com's AAVE guide, the ORAAL glossary) or a source that names AAVE as the origin
     Ball  = drag and ballroom talk, meaning checked against Wikipedia's Drag Race terminology page ("tea" is traced there to 1990s Black drag culture)
     Now   = current slang, meaning checked against Wikipedia's glossary of 2020s slang or Merriam-Webster's recent additions
     Every = everyday English idioms and feeling phrases
   Anything I couldn't confirm in a source I read in full is not here. It's in CHECK at the bottom, for you to judge. */
(function(){
const ORIGIN={AAVE:'AAVE',Ball:'Drag and ballroom',Now:'Current slang',Every:'Everyday'};
const RAW=`
be (habitual) | Something that happens regularly, not just right now | She be up at five every morning, praying before anybody else is awake. | grammar tender | She is regularly awake at five every morning. | AAVE | "She be tired" means she's often tired, not that she's tired this minute.
BIN (stressed been) | Something has been true for a long, long time | I BIN knew he was lying. I just wanted to see if he'd tell me himself. | grammar cutting | I have known for a long time that he was lying. | AAVE | The weight lands hard on BIN. Said softly, "been" means something else.
done (already, fully) | Already, completely, with feeling behind it | I done told you twice. I'm not doing this a third time. | grammar boundary fury | I have already told you this twice. | AAVE
stay ___ing | Always, constantly | You stay looking out for everybody but yourself. | grammar tender cutting | You are always looking after everyone except yourself. | AAVE
steady ___ing | Keeps on, no matter what | She steady talking like nobody asked her to stop. | grammar cutting playful | She keeps talking even though she was asked to stop. | AAVE
finna | About to, going to | I'm finna lay down and not think about any of this till morning. | grammar tired | I am about to lie down. | AAVE | From "fixing to."
I'ma | I'm going to | I'ma call you when I get home, okay? | grammar tender | I will call you when I get home. | AAVE
come ___ing (indignant) | Showing up acting a certain way, and you're not having it | Don't come in here acting like you don't know what you did. | grammar fury cutting | Do not pretend you are unaware of what you did. | AAVE
you crazy | You're ridiculous, with love or with an edge. "Are" is dropped | Girl, you crazy. I'm not wearing that to church. | grammar playful | You are being ridiculous. | AAVE
might could | Might be able to | I might could come by Friday if my shift ends on time. | grammar | I may be able to come by on Friday. | AAVE
ain't never | Never, with the double negative for weight | I ain't never felt nothing like that before. | grammar desire disbelief | I have never felt anything like that before. | AAVE
siditty | Snobbish, acting above everybody | She got real siditty after she moved uptown. | cutting gossip | She became quite snobbish after she moved. | AAVE | Also spelled seddity.
the kitchen | The hair at the nape of the neck | Her kitchen was the only part of her hair that told the truth about the humidity. | playful | The hair at the back of her neck had frizzed. | AAVE
bad-mouth | Talk badly about someone | He bad-mouthed me to the whole family, then asked me for a ride. | cutting hurt gossip | He spoke negatively about me to my family. | AAVE
main squeeze | Your main romantic partner | He introduced me as his main squeeze and I almost walked out. | playful flirt | He introduced me as his partner. | AAVE
I dig it | I like it, I get it | I dig what you're doing with the color. Keep going. | praise | I appreciate what you have done with the color. | AAVE
new threads | New clothes | New threads, new attitude. Who is she? | playful praise | You are wearing new clothes. | AAVE
chill out | Calm down | Chill out. Nobody's mad at you. | comfort | Please calm down. | AAVE
bussin' | Really good, especially food | This gumbo is bussin'. Who taught you? | praise joy | This gumbo is delicious. | AAVE
no cap | For real, not lying | No cap, that was the best night I've had in years. | joy | Honestly, that was the best night I have had in years. | AAVE
that's cap | That's a lie | You were almost there? That's cap and you know it. | cutting disbelief | I do not believe what you are telling me. | AAVE
crash out | Lose it, an outburst of rage or upset that wrecks things | I'm not about to crash out over a man who can't text back. | fury boundary | I am not going to lose my temper over him. | AAVE | Traced to Louisiana, spread by rappers and TikTok in 2024.
you good? | Are you okay? Gentle, or a warning, depending on tone | You good? You been quiet all night. | tender comfort | Are you all right? You have been quiet tonight. | AAVE
goofy | Silly, foolish | He's so goofy. He had the cashier laughing for five minutes. | playful | He is very silly. | AAVE | From "goofy ass."
lit | Exciting, a great time | That cookout was lit. My cheeks still hurt from laughing. | joy | The party was a lot of fun. | AAVE
turnt | Hyped up, partying hard | Everybody got turnt the second the DJ played that song. | joy playful | Everyone became very excited. | AAVE
Bye, Felicia | Dismissing someone who doesn't matter to you | He says he's leaving if I don't apologize. Bye, Felicia. | cutting boundary | I do not care if he leaves. | AAVE | From the 1995 film Friday.
what's the tea? | What's the gossip, what really happened? | Okay, what's the tea? Why did she leave early? | gossip playful | What happened? | Ball | Tea traces to 1990s Black drag culture.
spill the tea | Tell the gossip, all of it | Sit down and spill the tea. Every bit. | gossip playful | Tell me everything that happened. | Ball
throw shade | Insult someone, often quietly or behind their back | She threw shade at my dress all night with that little smile. | cutting gossip | She subtly insulted my dress. | Ball
no shade | No insult meant. Said with a criticism to soften it | No shade, but that color is not doing you any favors. | cutting playful | I do not mean to insult you, but that color does not suit you. | Ball | Goes with a criticism. After a compliment it makes no sense, because there was no insult to take back.
read someone | Cut someone down with words, sharp and accurate | She read him so clean he had nothing to say back. | cutting | She criticized him precisely. | Ball
kiki | A gathering of friends, often to gossip | Come over Friday, we're having a little kiki. | playful gossip joy | We are having friends over on Friday. | Ball
realness | Authenticity, the truest version of something | There was so much realness in that letter I had to put it down. | praise tender | The letter was deeply genuine. | Ball
she served | Presented a look or an idea with total commitment | She walked in serving grief and grace at the same time. | praise | She presented herself with a striking look. | Ball
sickening | Exceptionally amazing, flawless | That voice? Sickening. I got chills. | praise | Your voice was outstanding. | Ball
fierce | Put together and powerful, high praise | You look fierce. Go get that job. | praise pride | You look impressive. | Ball
gagged | Stunned, in a good way | I was gagged when she came down those stairs. | praise disbelief | I was stunned when I saw her. | Ball
werk | Own it, do it well | Werk! Look at you running that meeting. | praise joy | Well done. | Ball
snatched | On point; a small waist | Her waist was snatched in that corset. | praise flirt | She looked wonderful. | Ball
face was beat | Makeup done fully and well | Her face was beat and her nails were done. She meant business. | praise | Her makeup was flawless. | Ball
yas | Yes, with joy and encouragement | Yas! You finally said it out loud. | joy praise | Yes, I agree. | Ball
ate | Did it extremely well | You ate that presentation. They're still talking about it. | praise | You performed extremely well. | Now
ate and left no crumbs | Did it so well there's nothing left to say | She ate and left no crumbs. Nobody wanted to go after her. | praise | She performed perfectly. | Now
it's giving | It has the feel of, it gives off | This candlelight, this silk? It's giving honeymoon. | playful praise | This has a romantic atmosphere. | Now
out of pocket | Way out of line, too far | That comment at dinner was out of pocket and you know it. | cutting boundary | That comment was inappropriate. | Now
hits different | Lands better, in its own way | Coffee hits different when someone else made it for you. | tender joy | Coffee is better when someone else makes it. | Now
understood the assignment | Did exactly what was needed, and well | That outfit for the funeral? She understood the assignment. | praise | She dressed appropriately for the occasion. | Now | From Tay Money's 2021 song The Assignment.
locked in | Fully focused | Don't talk to me, I'm locked in on this chapter. | resolve | I am concentrating on this chapter. | Now
I'm cooked | I'm in trouble, it's over for me | If she finds that text, I'm cooked. | fear playful | I will be in serious trouble. | Now
let her cook | Let her keep going, she's onto something | Let her cook. She's about to say something real. | praise | Let her continue. | Now
face card never declines | Her face always gets her through | Late, no ID, still got in. Face card never declines. | praise flirt playful | She is so attractive that people make exceptions for her. | Now
glow-up | A big change for the better | Her glow-up after the divorce was biblical. | praise pride joy | She improved greatly after the divorce. | Now
the ick | Sudden turn-off toward someone you liked | He chewed with his mouth open and I got the ick. | playful cutting | I suddenly found him unattractive. | Now
red flag | A warning sign about someone | Him needing to know where you are every hour? Red flag. | boundary fear | That is a warning sign. | Now
green flag | A good sign about someone | He said sorry without making excuses. Green flag. | tender praise | That is a good sign. | Now
situationship | Something between dating and not | We're in a situationship and I hate every minute of it. | longing hurt | Our relationship is undefined. | Now
ghost someone | Cut off contact with no warning | He ghosted me after three months like I was a stranger. | hurt | He stopped contacting me without explanation. | Now
salty | Bitter, resentful | She's still salty I didn't invite her. | cutting gossip | She is still resentful. | Now
shook | Shaken, rattled | I was shook for days after that call. | fear disbelief | I was very disturbed by that call. | Now | Linked to 1990s hip-hop.
clapback | A quick, sharp comeback | Her clapback was so fast the whole table went quiet. | cutting praise | Her reply was swift and witty. | Now
slay | Do something extremely well | You slayed that toast. Grandma was crying. | praise | Your toast was excellent. | Now
mid | Average, nothing special | The food was mid but the company made it worth it. | cutting | The food was mediocre. | Now
rizz | Charm, romantic appeal | He has zero rizz but somehow it works on me. | flirt playful | He is not charming, yet I am attracted to him. | Now
main character | Wants everything to center on them | Not her making my birthday about her again. Main character. | cutting | She wants to be the center of attention. | Now
delulu | Delusional, often about love | I'm delulu enough to think he'll call. | longing playful | I am unrealistic about this. | Now
touch grass | Go outside, get off the internet | You need to touch grass and call your mama. | playful cutting | You should spend time offline. | Now
my Roman Empire | Something you think about all the time | That one hug in the parking lot is my Roman Empire. | longing playful | I think about that hug constantly. | Now
caught in 4K | Caught clearly, with proof | Said he was home. Caught in 4K at the bar. | cutting gossip | He was caught lying. | Now
pookie | A sweet nickname, or sarcastic | Come here, pookie. You've had a long day. | tender playful | Come here, sweetheart. | Now
bet | Yes, okay, deal | You'll bring the wine? Bet. | playful | Yes, agreed. | Now
take the L | Accept the loss | I'm taking the L on this one and moving on. | resolve | I accept that I lost. | Now
that's a W | That's a win | You said no and meant it. That's a W. | praise pride | That is a success. | Now
baddie | A confident, stylish, attractive woman | She walked in like a baddie and left like a legend. | praise flirt | She is confident and attractive. | Now
fine | Very attractive | He's fine and he knows it, which is the problem. | flirt desire | He is very attractive. | Now
be for real | Be serious, stop playing | Be for real. You think I'd forget your birthday? | disbelief playful | Please be serious. | Now | Online as bffr, with a swear in the middle.
I can't lie | Honestly | I can't lie, I missed you more than I let on. | tender longing | Honestly, I missed you. | Now | Online as icl.
if you know, you know | An inside joke or shared secret | That song, that porch, that summer. If you know, you know. | playful longing | Those who were there will understand. | Now | Online as iykyk.
glaze | Flatter way too much | Stop glazing him. He did the bare minimum. | cutting | Stop praising him so much. | Now
yap | Talk too much | He yapped the whole ride and never asked me one question. | cutting tired | He talked constantly. | Now
function | A party, a hangout | You coming to the function tonight? | playful joy | Are you coming to the party? | Now
hard pass | A firm no | Another double shift? Hard pass. | boundary | I will not do that. | Now
love language | How someone shows and feels love | Her love language is feeding people. | tender | She shows love by cooking for people. | Now
side-eye | A sideways look of doubt or scorn | Grandma gave him a side-eye that could peel paint. | cutting playful | She looked at him with suspicion. | Now
I've got you | I'm here, I'll hold you up | Breathe. I've got you. | tender comfort devotion | I will support you. | Every
I'm right here | I'm present, you're not alone | Look at me. I'm right here. | tender comfort | I am with you. | Every
take your time | No rush, go at your pace | Take your time. I'm not going anywhere. | tender comfort | There is no hurry. | Every
I'm not going anywhere | I'm staying | Yell if you need to. I'm not going anywhere. | devotion tender | I will remain with you. | Every
you're safe with me | You can let your guard down | You can cry. You're safe with me. | tender comfort devotion | You are safe in my company. | Every
you're my person | You're the one I turn to | No matter who else comes along, you're my person. | devotion tender | You are the most important person to me. | Every
you mean the world to me | You matter more than anything | I don't say it enough. You mean the world to me. | devotion tender | You are very important to me. | Every
my heart is full | Overflowing with love or gratitude | Everybody at one table again. My heart is full. | joy tender | I feel deeply happy. | Every
I'd do it all again | No regrets, worth every cost | Every fight, every mile. I'd do it all again. | devotion | I do not regret any of it. | Every
wouldn't change a thing | It's right exactly as it is | Messy, loud, ours. I wouldn't change a thing. | joy devotion | I am satisfied with everything. | Every
all yours | Fully given over | Tonight I'm all yours. Phone's off. | devotion flirt | I am entirely available to you. | Every
come here | Get close to me | Come here. Let me look at you. | tender flirt | Please come closer. | Every
counting the days | Waiting hard for something | I'm counting the days till you're home. | longing | I am eager for your return. | Every
can't get you out of my head | Thinking about you constantly | I can't get you out of my head and I've stopped trying. | longing desire | I think about you constantly. | Every
I ache for you | Want you so much it hurts | Three weeks apart and I ache for you. | longing desire | I miss you intensely. | Every
wish you were here | Missing someone in a moment | This sunset is wasted on me. Wish you were here. | longing tender | I would like you to be with me. | Every
miss you something awful | Miss you badly | Miss you something awful. Call me tonight. | longing | I miss you very much. | Every
look at you | You look amazing, admiringly | Well, look at you. Who are you dressed for? | flirt praise | You look very nice. | Every
you're trouble | You're dangerous to want | You're trouble and I'm walking right into it. | flirt desire | You are a bad influence on me. | Every
don't start something you can't finish | Don't tease unless you mean it | Don't start something you can't finish. | flirt desire | Do not provoke me unless you intend to follow through. | Every
you know exactly what you're doing | You're teasing on purpose | Biting your lip like that? You know exactly what you're doing. | flirt desire | You are doing this deliberately. | Every
weak in the knees | Overcome with attraction | That voice in my ear had me weak in the knees. | desire flirt | I was very attracted to him. | Every
butterflies in my stomach | Nervous excitement | First date in years and I've got butterflies in my stomach. | flirt fear joy | I feel nervous and excited. | Every
take my breath away | Stun me with beauty or feeling | You still take my breath away. | desire devotion | You still astonish me. | Every
can't keep my hands off you | Constant physical want | Sit still. I can't keep my hands off you. | desire flirt | I constantly want to touch you. | Every
catch feelings | Start to fall for someone without meaning to | It was supposed to be casual and I caught feelings. | longing fear | I developed romantic feelings. | Every
head over heels | Deeply in love | She's head over heels and it's written all over her. | devotion joy | She is deeply in love. | Every
fall for someone | Start to love someone | I didn't plan to fall for you. | longing devotion | I did not intend to love you. | Every
sweep someone off their feet | Charm someone completely | He swept her off her feet with one dance. | flirt joy | He charmed her immediately. | Every
make the first move | Be the one to start it | If you want him, make the first move. | flirt resolve | You should initiate. | Every
play hard to get | Act less interested than you are | Stop playing hard to get. You texted me first. | flirt playful | Stop pretending you are not interested. | Every
my heart sank | Sudden heavy dread or sadness | When I saw his car wasn't there, my heart sank. | grief fear | I felt sudden disappointment. | Every
it knocked the wind out of me | Hit so hard you couldn't breathe | The news knocked the wind out of me. | grief hurt | The news shocked me badly. | Every
a lump in my throat | About to cry, holding it back | I couldn't finish the toast. Lump in my throat. | grief tender | I was close to tears. | Every
cried my eyes out | Cried hard and long | I cried my eyes out in the car before I went in. | grief hurt | I cried a great deal. | Every
it broke my heart | It hurt deeply | Seeing her alone at the table broke my heart. | grief hurt | It made me very sad. | Every
gutted | Devastated, emptied out | I'm gutted. I really thought this one was it. | grief hurt | I am very disappointed. | Every
it hit me out of nowhere | Grief or feeling arrived without warning | I was fine, then a song came on and it hit me out of nowhere. | grief | I suddenly became emotional. | Every
I'm still not over it | It still hurts | It's been two years and I'm still not over it. | grief hurt | I continue to feel the loss. | Every
barely holding it together | About to fall apart | I'm barely holding it together, so please be gentle. | grief tired fear | I am struggling to stay composed. | Every
falling apart | Breaking down | After the funeral I just fell apart. | grief | I became emotionally overwhelmed. | Every
the floor dropped out | Everything gave way at once | When the doctor paused, the floor dropped out. | grief fear | I felt sudden terror. | Every
gone too soon | Died too young | She was gone too soon and the house still feels it. | grief | She died young. | Every
it still gets me | Still makes me emotional | That voicemail still gets me. | grief longing | It still affects me emotionally. | Every
never the same since | Changed for good by something | He's never been the same since his brother died. | grief | He changed permanently after the loss. | Every
it cut deep | Hurt badly | What she said about my mother cut deep. | hurt | Her comment hurt me deeply. | Every
that stung | That hurt, sharply | That stung, and I think you meant it to. | hurt cutting | That comment hurt me. | Every
rub salt in the wound | Make a hurt worse | Bringing her to my party was rubbing salt in the wound. | hurt cutting | That made the hurt worse. | Every
stab in the back | Betray someone who trusted you | My own cousin stabbed me in the back. | hurt fury | My cousin betrayed me. | Every
left me hanging | Didn't follow through, left me waiting | You left me hanging all night without a word. | hurt | You did not respond. | Every
left on read | Saw the message and didn't answer | He left me on read for three days, then sent a meme. | hurt playful | He ignored my message. | Every
took it hard | Was badly affected | She took the breakup hard. | grief hurt | She was badly affected. | Every
the last straw | The final thing you can bear | Him lying to my face was the last straw. | fury boundary | That was the final offense. | Every
I'm done | No more, finished with this | I'm done. I'm not explaining myself again. | boundary fury tired | I will not continue. | Every
not today | Not putting up with it right now | Not today, Satan. Not today. | boundary playful | I will not accept this now. | Every
I'm not doing this with you | I refuse this argument | I'm not doing this with you in front of the kids. | boundary | I will not argue with you. | Every
watch your tone | Speak to me with respect | Watch your tone. I'm not one of your friends. | boundary cutting | Please speak respectfully. | Every
who do you think you're talking to? | You forgot who I am | Who do you think you're talking to? | fury boundary | You are being disrespectful. | Every
don't play with me | Don't test me or mess with me | Don't play with me. I know where you were. | boundary fury | Do not try to deceive me. | Every
you've got some nerve | You're bold to try this | You've got some nerve showing up here after what you did. | fury cutting | You are very presumptuous. | Every
try me | Go ahead and test me | Say one more word about my sister. Try me. | fury boundary | I dare you to continue. | Every
I said what I said | I'm standing by it | Was it harsh? Maybe. I said what I said. | boundary pride | I stand by my statement. | Every
kick rocks | Go away | He wants another chance? He can kick rocks. | cutting boundary | He should leave. | Every
mind your business | Stay out of it | Mind your business, auntie. I'm grown. | boundary cutting | This does not concern you. | Every
I see right through you | I know what you're really doing | Smile all you want. I see right through you. | cutting | I understand your true intentions. | Every
two-faced | Nice to your face, cruel behind your back | She's two-faced and everyone at work knows it. | cutting gossip | She is insincere. | Every
all bark and no bite | Threatens but never acts | He's all bark and no bite. Ignore him. | cutting | He makes empty threats. | Every
fed up | Out of patience | I'm fed up with cleaning up after grown men. | fury tired | I have lost patience. | Every
over it | Done caring about it | I was hurt for a year. Now I'm over it. | boundary resolve | I no longer care about it. | Every
lose my cool | Lose my temper | I almost lost my cool when he laughed. | fury | I almost became angry. | Every
get under my skin | Annoy me deeply | The way he says my name gets under my skin. | fury | He irritates me. | Every
push my buttons | Provoke me on purpose | You know how to push my buttons and you love it. | fury flirt | You deliberately provoke me. | Every
my blood was boiling | Furious | My blood was boiling the whole drive home. | fury | I was extremely angry. | Every
beat around the bush | Avoid saying the thing | Stop beating around the bush. Did you cheat? | cutting | Please be direct. | Every
call someone out | Name what they did, openly | I called him out in front of everyone. | cutting resolve | I criticized him publicly. | Every
cut someone off | End a relationship completely | I cut her off and my peace came back. | boundary resolve | I ended the relationship. | Every
burn bridges | Ruin a relationship for good | Don't burn bridges on your way out. | boundary | Do not damage relationships permanently. | Every
hold a grudge | Stay angry for a long time | She held that grudge for twenty years. | fury hurt | She remained resentful. | Every
let it go | Release it | I'm letting it go. It's too heavy to carry. | comfort resolve | I am choosing to stop worrying about it. | Every
I'm dead | That's so funny I can't | You said that to his mother? I'm dead. | playful joy | That is extremely funny. | Now
I can't with you | You're too much, lovingly | You wore that to brunch? I can't with you. | playful | You are ridiculous. | Every
you're a mess | You're chaotic, said with love | You're a mess and I love you for it. | playful tender | You are disorganized, but I love you. | Every
stop it | You're too much, playfully | Stop it. You're making me blush. | playful flirt | You are flattering me. | Every
over the moon | Thrilled | Mama was over the moon when she heard. | joy | She was delighted. | Every
on cloud nine | Blissfully happy | She's been on cloud nine since the proposal. | joy | She has been very happy. | Every
grinning ear to ear | Smiling hugely | He walked out grinning ear to ear. | joy | He was smiling widely. | Every
cracked me up | Made me laugh hard | That story about your uncle cracked me up. | joy playful | That story was very funny. | Every
living my best life | Happy and free | Sun on my face, no alarm. Living my best life. | joy pride | I am very content. | Every
a whole mood | Exactly how I feel | Rain, blanket, no plans. A whole mood. | joy playful | That matches my feelings exactly. | Every
say it louder for the people in the back | That's important, more people need to hear it | Rest is not lazy. Say it louder for the people in the back. | praise resolve | That point deserves emphasis. | Every
you did that | You made that happen, take the credit | That whole room was laughing. You did that. | praise pride | You accomplished that. | Every
proud of you | I'm proud of who you are and what you did | I don't know if anybody told you today. I'm proud of you. | praise tender | I am proud of you. | Every
you killed it | You did amazingly | You killed it up there. Your hands didn't even shake. | praise | You performed very well. | Every
nailed it | Got it exactly right | First try and you nailed it. | praise pride | You did it perfectly. | Every
knocked it out of the park | Did far better than expected | The bakery knocked the cake out of the park. | praise | The result was excellent. | Every
held your own | Stood strong against pressure | They came for you and you held your own. | praise pride | You defended yourself well. | Every
you're glowing | You look radiant and happy | You're glowing. Whatever you're doing, keep doing it. | praise tender | You look healthy and happy. | Every
look at you go | Admiring someone's progress | Two chapters this week? Look at you go. | praise joy | You are making excellent progress. | Every
my heart was in my throat | Terrified, waiting | My heart was in my throat until she picked up. | fear | I was extremely anxious. | Every
scared stiff | Too scared to move | I was scared stiff when the lights went out. | fear | I was very frightened. | Every
on edge | Tense, waiting for something bad | I've been on edge since that phone call. | fear | I have felt anxious. | Every
cold feet | Last-minute fear before a commitment | He got cold feet the night before the wedding. | fear | He became nervous about committing. | Every
walking on eggshells | Afraid to set someone off | I'm tired of walking on eggshells in my own house. | fear tired boundary | I am careful not to upset him. | Every
wanted the ground to swallow me | So embarrassed I wanted to vanish | When my phone rang in church I wanted the ground to swallow me. | shame playful | I was very embarrassed. | Every
red in the face | Flushed with embarrassment or anger | He was red in the face by the end of it. | shame fury | He was flushed. | Every
running on empty | Exhausted with nothing left | I'm running on empty but I still showed up. | tired | I am exhausted. | Every
burnt out | Worn down past rest | I'm burnt out. A nap won't fix this. | tired | I am exhausted from overwork. | Every
at the end of my rope | Out of patience and strength | I'm at the end of my rope with this landlord. | tired fury | I have no patience left. | Every
wiped | Completely tired | After that shift I'm wiped. | tired | I am very tired. | Every
bone-tired | Tired all the way through | Bone-tired, but the pages are done. | tired pride | I am deeply tired. | Every
can't catch a break | Bad luck keeps coming | Car broke, then the rent went up. I can't catch a break. | tired grief | I keep having misfortune. | Every
that's on me | That's my fault | I forgot to call. That's on me. | apology | That was my mistake. | Every
my bad | Sorry, my mistake, lightly | My bad, I didn't see you there. | apology playful | I apologize. | Every
I owe you one | I'll return the favor | You picked up the kids? I owe you one. | tender | I will repay the favor. | Every
make it up to you | Do something to repair it | Let me make it up to you. Dinner, my treat. | apology tender | Let me compensate you. | Every
I hear you | I understand what you're saying | I hear you. You're tired of carrying this alone. | comfort tender | I understand your concern. | Every
that makes sense | Your feeling is reasonable | Of course you're angry. That makes sense. | comfort | Your reaction is understandable. | Every
you're not crazy | What you're seeing is real | You're not crazy. He did say that. | comfort | Your perception is accurate. | Every
it's not your fault | You're not to blame | Listen to me. It's not your fault. | comfort tender | You are not responsible. | Every
one day at a time | Take it slowly, just today | We don't fix it all tonight. One day at a time. | comfort resolve | We will proceed gradually. | Every
go easy on yourself | Be gentle with yourself | Go easy on yourself. You just lost your dad. | comfort tender | Please be kind to yourself. | Every
you don't have to explain | I understand already | You don't have to explain. I was there. | comfort tender | No explanation is necessary. | Every
it is what it is | It can't be changed, accept it | It is what it is. We move. | resolve tired | The situation cannot be changed. | Every
water under the bridge | In the past, forgiven | That fight? Water under the bridge. | comfort | That is in the past. | Every
clear the air | Talk it out to ease tension | We need to clear the air before the wedding. | apology resolve | We should discuss the problem openly. | Every
bury the hatchet | Make peace | They finally buried the hatchet at Thanksgiving. | apology | They reconciled. | Every
are you serious right now? | I can't believe this | You ate my leftovers? Are you serious right now? | disbelief fury | I cannot believe you did that. | Every
you're kidding | No way, that can't be true | She's pregnant? You're kidding. | disbelief joy | That is surprising. | Every
the nerve | How dare they | The nerve of him, asking me for money. | fury disbelief | He was very presumptuous. | Every
out of nowhere | Suddenly, unexpected | Out of nowhere he says he loves me. | disbelief | Unexpectedly, he declared his love. | Every
I heard it through the grapevine | Heard it as gossip | I heard it through the grapevine you're moving. | gossip | I was told indirectly. | Every
between you and me | Keep this secret | Between you and me, I never liked him. | gossip | Confidentially, I disliked him. | Every
not my place | Not mine to say | It's not my place, but she deserves better. | gossip boundary | It is not my role to comment. | Every
it's now or never | Last chance | Tell her tonight. It's now or never. | resolve | This is the final opportunity. | Every
put my foot down | Refuse firmly | I put my foot down. No more lending money. | boundary resolve | I firmly refused. | Every
stand my ground | Hold my position | He yelled and I stood my ground. | resolve pride | I did not back down. | Every
no turning back | Committed now | I signed it. No turning back. | resolve | The decision is final. | Every
pull yourself together | Get composed | Pull yourself together, then go back in. | resolve | Compose yourself. | Every
shake it off | Let it roll off you | They're jealous. Shake it off. | comfort resolve | Do not let it affect you. | Every
bet on yourself | Trust your own ability, take the risk | Nobody else will, so bet on yourself. | resolve pride | Have faith in your abilities. | Every
show up for yourself | Do the thing you need for you | Some days showing up for yourself means staying in bed. | resolve tender | Prioritize your needs. | Every
I could kick myself | Annoyed at my own mistake | I left the stove on again. I could kick myself. | shame | I am frustrated with myself. | Every
I'll never live it down | People will tease me about it forever | I called the pastor "babe." I'll never live it down. | shame playful | I will be reminded of this for a long time. | Every
my face was on fire | Burning with embarrassment | My face was on fire the whole walk back to my seat. | shame | I was very embarrassed. | Every
I didn't know where to look | Too awkward to meet anyone's eyes | When they started arguing at dinner, I didn't know where to look. | shame | I felt awkward. | Every
I feel like a fool | Embarrassed at being tricked or wrong | I believed every word. I feel like a fool. | shame hurt | I feel foolish. | Every
caught red-handed | Caught in the act | Caught red-handed with my hand in the cookie tin. | shame playful | I was caught in the act. | Every
with my tail between my legs | Leaving ashamed and defeated | He came back with his tail between his legs. | shame | He returned humbled. | Every
eat my words | Admit I was wrong | I said she'd never finish it. I'm eating my words. | shame apology | I admit I was wrong. | Every
swallow my pride | Put pride aside to do the right thing | I swallowed my pride and called her first. | apology resolve | I set aside my pride. | Every
I was out of line | I behaved wrongly | I was out of line last night. I'm sorry. | apology | My behavior was inappropriate. | Every
I should have been there | Regret for being absent | I should have been there. I'm so sorry. | apology grief | I regret that I was absent. | Every
I didn't mean it like that | My words came out wrong | I didn't mean it like that. Let me try again. | apology | I was misunderstood. | Every
I messed up | I made a mistake | I messed up, and I'm not going to make excuses. | apology | I made an error. | Every
can you forgive me? | Asking to be forgiven | I know I hurt you. Can you forgive me? | apology tender | Will you forgive me? | Every
you drive me crazy | You make me wild, with love or frustration | You drive me crazy and I wouldn't trade you. | flirt devotion playful | You affect me strongly. | Every
I can't stop thinking about last night | Still caught up in a shared night | I can't stop thinking about last night. | desire longing | I keep remembering last night. | Every
you look good enough to eat | Very attractive, with appetite in it | Don't look at me like that. You look good enough to eat. | desire flirt | You are very attractive. | Every
make my mouth water | Make me want something badly | The way you move makes my mouth water. | desire | You make me desire you. | Every
set me on fire | Make me burn with want | One touch and you set me on fire. | desire | Your touch excites me intensely. | Every
I'm all in | Fully committed | I'm all in. Whatever this becomes. | devotion resolve | I am fully committed. | Every
ride or die | Loyal no matter what | She's my ride or die since third grade. | devotion | She is completely loyal. | Every
through thick and thin | Through good times and bad | We stayed together through thick and thin. | devotion | We remained together in all circumstances. | Every
you're the one | You're the person meant for me | I knew it at the bus stop. You're the one. | devotion | You are my true partner. | Every
I'd walk through fire for you | I'd do anything for you | Don't doubt me. I'd walk through fire for you. | devotion | I would do anything for you. | Every
I only have eyes for you | No one else interests me | Let them look. I only have eyes for you. | devotion flirt | I am only interested in you. | Every
you had me at hello | I was won over right away | Honestly? You had me at hello. | devotion flirt | I was attracted to you immediately. | Every
my heart skipped a beat | A jolt of excitement or love | When you said my name, my heart skipped a beat. | flirt joy | I felt a sudden thrill. | Every
the one that got away | A love you lost and still think about | Every song on that album is about the one that got away. | longing grief | A lost love I still think of. | Every
what could have been | A future that didn't happen | Sometimes I sit with what could have been. | longing grief | I think about the alternative. | Every
I'd give anything for one more day | Longing for someone gone | I'd give anything for one more day with her. | grief longing | I wish I had more time with her. | Every
it's quiet without you | Your absence is loud | The house is quiet without you. | longing grief tender | I notice your absence. | Every
I keep reaching for my phone to call her | Forgetting for a second that someone is gone | I keep reaching for my phone to call her. | grief | I forget that she is gone. | Every
heavy heart | Deep sadness | It's with a heavy heart I'm telling you this. | grief | I am sad to tell you. | Every
it's a lot | It's overwhelming | It's a lot right now. I'm still standing, but it's a lot. | tired grief | It is overwhelming. | Every
I'm hanging in there | Coping, barely | I'm hanging in there. Some days better than others. | tired comfort | I am coping. | Every
keep your head up | Stay hopeful | Keep your head up. This isn't the end of your story. | comfort resolve | Stay hopeful. | Every
lean on me | Let me support you | You don't have to be strong today. Lean on me. | comfort devotion | Let me support you. | Every
you're not alone in this | Others are with you | You're not alone in this. We'll figure it out. | comfort tender | You have support. | Every
I'm here when you're ready | No pressure, I'll wait | No need to talk now. I'm here when you're ready. | comfort tender | I will listen whenever you wish. | Every
cut yourself some slack | Stop being so hard on yourself | Cut yourself some slack. You did your best. | comfort | Be less critical of yourself. | Every
get it off your chest | Say what's weighing on you | Go on. Get it off your chest. | comfort | Tell me what is bothering you. | Every
spill it | Tell me, now | You've been smiling all day. Spill it. | gossip playful | Tell me what happened. | Every
you didn't hear it from me | Keep my name out of this | You didn't hear it from me, but they're splitting. | gossip | Please do not reveal that I told you. | Every
the plot thickens | It's getting more interesting | His ex was there too? The plot thickens. | gossip playful | The situation is becoming more complicated. | Every
I knew it | My suspicion was right | I knew it. I knew it the second she walked in. | disbelief pride | My suspicion was correct. | Every
you've got to be kidding me | This is unbelievable, often annoyed | A flat tire? Today? You've got to be kidding me. | disbelief fury | This is unbelievable. | Every
I can't believe my eyes | What I'm seeing is unreal | You cooked? I can't believe my eyes. | disbelief joy playful | I am very surprised. | Every
I'm speechless | Too moved or shocked to speak | You did all this for me? I'm speechless. | disbelief joy tender | I have no words. | Every
watch me | Doubt me and see | You think I can't? Watch me. | resolve pride | I will prove you wrong. | Every
I've got this | I can handle it | Go. I've got this. | resolve pride | I can manage this. | Every
not on my watch | Not while I'm here | Nobody's hurting my baby. Not on my watch. | resolve devotion boundary | I will not allow that. | Every
that's not my problem | I'm not taking that on | You're late again? That's not my problem. | boundary | That is not my responsibility. | Every
I don't owe you an explanation | You're not entitled to my reasons | I said no. I don't owe you an explanation. | boundary | I am not obliged to explain. | Every
don't you dare | Warning not to do something | Don't you dare walk out while I'm talking. | fury boundary | Do not do that. | Every
I'm not the one | I won't tolerate it from you | Talk to your friends like that. I'm not the one. | boundary cutting | I will not accept this treatment. | Every
bless your heart | Sympathy, or pity with a sting, depending on tone | You tried to fix it yourself? Bless your heart. | cutting tender | You meant well. | Every | In the South it can be sweet or a quiet insult. Tone decides.
must be nice | Bitter about someone else's ease | Two vacations this year? Must be nice. | cutting | You are fortunate. | Every
I'll pray for you | Concern, or a polite dismissal | You're still dating him? I'll pray for you. | cutting tender | I am concerned about you. | Every | Can be sincere or a dig.
you made my day | You made me very happy | That message made my day. | joy tender | Your message pleased me greatly. | Every
I'm tickled | Delighted and amused | I'm tickled you remembered. | joy playful | I am pleased. | Every
`;
const ORIGINS=ORIGIN;
window.PHRASES=RAW.trim().split('\n').map((l,i)=>{const f=l.split(' | ').map(s=>s.trim());
  return{id:i,p:f[0],m:f[1],e:f[2],t:(f[3]||'').split(/\s+/).filter(Boolean),f:f[4]||'',o:ORIGINS[f[5]]||f[5]||'',n:f[6]||''}});

/* Check these: I believe these are real and common, but I couldn't confirm the meaning or who uses it
   in a source I could read in full. Kept out of the drills and games. Your call. */
window.PHRASE_CHECK=[
 ['periodt','End of discussion, said for emphasis','Named in a news list of AAVE terms, but not defined there.'],
 ['chile','Child, used as an exclamation, often "chile, anyway"','Not found in a source I could read.'],
 ['deadass','Seriously, for real','Not found in a source I could read.'],
 ['on God','I swear, I mean it','Not found in a source I could read.'],
 ['say less','Got it, no need to say more','Not found in a source I could read.'],
 ['it\'s the ___ for me','This specific thing is what gets me, good or bad','Not found in a source I could read.'],
 ['stand on business','Do what you said you would, hold your position','Not found in a source I could read.'],
 ['the library is open','Time to read someone','The source defines "library" as queens taking turns reading each other, but not this full phrase.'],
 ['okurrr','An emphatic "okay"','The source gives the meaning but says nothing about where it came from.'],
 ['hunty','Honey, an endearment','The source only says it is "possibly" a blend, so the meaning is uncertain.'],
 ['drip','Stylish, expensive clothes','Meaning confirmed, but the source says nothing about who started it.'],
 ['pick-me','Someone who puts others down to get approval','Meaning confirmed, but it is often used to shame women, so use with care.'],
 ['that\'s on everything','I swear it\'s true','Not found in a source I could read.'],
 ['bestie','Best friend','Not found in a source I could read.'],
 ['no shade after a compliment','Example: "her body is tea, no shade"','This is the misuse you pointed out. "No shade" belongs with a criticism.']
];
})();
