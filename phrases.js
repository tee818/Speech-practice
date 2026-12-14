/* The living library.
   One entry per line:  line | who | shelf | feelings | when you'd say it (living phrases only, optional)
   shelf: L = living phrase, D = deep line.
   Add new finds at the END of the list. Nothing above them changes, so every saved attempt keeps pointing at its line.
   Lines you add in the app live on your phone (and in your backups), not in this file. */
(function(){
const RAW=String.raw`
you know ball | T | L | swagger, wit | when they already know how this goes and are acting brand new
If you cross me everything's up | T | L | menace, warning | when you want them to know there's no line you won't cross back
What is to give light must endure the burning | Anton Wildgans, as quoted by Viktor Frankl | D | rebirth, ache
You ain't gon' never know peace messin' how you do. | The Hidden Porch (Lemon8) | L | menace, judgment
Let what you did haunt everything you try to build. | The Hidden Porch (Lemon8) | L | menace, fury
I hope your joy turn sour in your mouth. | The Hidden Porch (Lemon8) | L | menace, fury
You gone learn what it feel like to cry from the chest. | The Hidden Porch (Lemon8) | L | menace, grief
Ain't no good comin' to you, not how you move. | The Hidden Porch (Lemon8) | L | menace, judgment
God done turned His face from you, baby. | The Hidden Porch (Lemon8) | L | menace, judgment
Your days gon' run long and lonely. | The Hidden Porch (Lemon8) | L | menace
Every secret you hold gon' rot out loud. | The Hidden Porch (Lemon8) | L | menace, warning
Let the lies you told raise up and choke you. | The Hidden Porch (Lemon8) | L | fury, menace
You ain't got no covering left. | The Hidden Porch (Lemon8) | L | menace, warning
Everything you laughed at gon' cry through you. | The Hidden Porch (Lemon8) | L | menace, judgment
You cursed yourself the moment you spoke on me. | The Hidden Porch (Lemon8) | L | menace, swagger
Whatever path you walk now got thorns in it. | The Hidden Porch (Lemon8) | L | menace
Ain't nothin' coming for you but consequence. | The Hidden Porch (Lemon8) | L | menace, judgment
You done walked into a storm that know your name. | The Hidden Porch (Lemon8) | L | menace, warning
May your name never sit easy in no room again. | The Hidden Porch (Lemon8) | L | menace, fury
I won't touch you — I'ma let time teach you. | The Hidden Porch (Lemon8) | L | menace, swagger | when you're done fighting and you know life will do it for you
Whatever you stole, may it burn your hands. | The Hidden Porch (Lemon8) | L | fury, menace
Every shut eye ain't asleep. | The Hidden Porch (Lemon8) | L | warning, wit | when someone thinks you aren't paying attention
Down here, wisdom don't come in textbooks — it come in whispers. | The Hidden Porch (Lemon8) | L | faith, wit
Talkin' out the side of your neck | Southern saying, via The Hidden Porch | L | judgment, wit | when someone gets disrespectful with you
Gettin' above yo' raisin' | Southern saying, via The Hidden Porch | L | judgment, wit | when someone forgets where they came from
Ain't studdin' you | Southern saying, via The Hidden Porch | L | defiance, swagger | when they want a reaction you won't give
Tore up from the floor up | Southern saying, via The Hidden Porch | L | wit
You got some sand | Southern saying, via The Hidden Porch | L | pride, wit | when somebody showed nerve you didn't expect
Mean as a snake | Southern saying, via The Hidden Porch | L | wit, judgment
Runnin' off at the mouth | Southern saying, via The Hidden Porch | L | judgment, wit
Bout to have a conniption | Southern saying, via The Hidden Porch | L | fury, wit
Don't let the door hit ya | Southern saying, via The Hidden Porch | L | defiance, wit | when someone is leaving and you're glad
Get somewhere and sit down | Southern saying, via The Hidden Porch | L | judgment, wit
He got some nerve | Southern saying, via The Hidden Porch | L | fury, wit
Hush yo' mouth | Southern saying, via The Hidden Porch | L | wit, wonder | when the news is too good or too wild to be true
Every goodbye ain't gone. | Black mama wisdom (Defender Network) | L | warning, faith | when someone leaves like it's final
God don't like ugly—and He ain't too fond of cute, either. | Black mama wisdom (Defender Network) | L | judgment, wit
They'll smile in your face and talk about you behind your back. Watch how folks move. | Black mama wisdom (Defender Network) | L | warning
You can do bad all by yourself. | Black mama wisdom (Defender Network) | L | swagger, judgment | when someone is more trouble than help
What's done in the dark will come to light. | Black mama wisdom (Defender Network) | L | warning, faith
If they wanted to, they would. | Black mama wisdom (Defender Network) | L | ache, judgment
Keep living. | Black mama wisdom (Defender Network) | L | warning, wit | when someone young is sure they know how life goes
Don't let your mouth write a check your behind can't cash. | Black mama wisdom (Defender Network) | L | warning, wit
I'm not one of your little friends. | Black mama saying (Blavity, MadameNoire) | L | judgment, swagger | when someone gets too familiar
Do I look like booboo the fool? | Black mama saying (Blavity, MadameNoire) | L | wit, defiance
A hard head makes a soft behind. | Black mama saying (Blavity, MadameNoire) | L | warning
First of all, check your tone. | Black mama saying (Blavity, MadameNoire) | L | defiance, warning
You smellin' yourself. | Black mama saying (Blavity, MadameNoire) | L | wit, judgment | when someone's gotten too grown or too proud
Keep playing and see what happens. | Black mama saying (Blavity, MadameNoire) | L | menace, warning
I brought you in this world, and I can take you out. | Black mama saying (Blavity, MadameNoire) | L | menace, wit
You better fix your face before I fix it for you. | Black mama saying (Blavity, MadameNoire) | L | menace, wit
I'm not raising no fool. | Black mama saying (Blavity, MadameNoire) | L | pride, judgment
Ain't nothing open after midnight but legs and the hospital | Black mama saying (Celebree) | L | wit, warning
Don't let the street lights beat you home. | Black mama saying (Celebree) | L | warning, tenderness
Blessed and highly favored | Everyday church talk (NewsOne) | L | faith, swagger | when someone asks how you're doing and you mean it
Reclaiming my time. | Maxine Waters | L | defiance, swagger | when someone talks in circles to run out your clock
I am a strong black woman. I cannot be intimidated, and I'm not going anywhere. | Maxine Waters | L | defiance, pride
If you shoot me you better shoot straight… there's nothing like a wounded animal. | Maxine Waters | L | menace, defiance
I desire the things which will destroy me in the end. | Sylvia Plath | D | hunger, ache
The blood of love welled up in my heart with a slow pain. | Sylvia Plath | D | devotion, ache
I talk to God but the sky is empty. | Sylvia Plath | D | grief, solitude
I must get back my soul from you; I am killing my flesh without it. | Sylvia Plath | D | longing, ache
Perhaps when we find ourselves wanting everything, it is because we are dangerously near to wanting nothing. | Sylvia Plath | D | hunger, grief
I took a deep breath and listened to the old brag of my heart: I am, I am, I am. | Sylvia Plath, The Bell Jar | D | pride, rebirth
I am inhabited by a cry. | Sylvia Plath | D | grief, ache
And I eat men like air. | Sylvia Plath, Lady Lazarus | D | menace, rebirth
The blood jet is poetry | Sylvia Plath | D | hunger, rebirth
The sheets grow heavy as a lecher's kiss. | Sylvia Plath | D | hunger, menace
How frail the human heart must be — | Sylvia Plath | D | tenderness, grief
Love is the axis and breath of my life. | Anaïs Nin | D | devotion
I am so thirsty for the marvelous that only the marvelous has power over me. | Anaïs Nin | D | hunger, wonder
I only believe in intoxication, in ecstasy, and when ordinary life shackles me, I escape, one way or another. | Anaïs Nin | D | hunger, freedom
Passion gives me moments of wholeness. | Anaïs Nin | D | hunger, devotion
The truly faithless one is the one who makes love to only a fraction of you. And denies the rest. | Anaïs Nin | D | devotion, judgment
Ordinary life does not interest me. I seek only the high moments. | Anaïs Nin | D | hunger, swagger
Here I shout, I dance, I weep, I gnash my teeth, I go mad — all by myself, in bad English, in chaos. | Anaïs Nin | D | freedom, solitude
I feel my own blood thundering inside of me, I feel the horror of falling into abysms. | Anaïs Nin | D | ache, hunger
I love your silences, they are like mine. | Anaïs Nin | D | tenderness, devotion
You will always know what I am saying even if I do not. | Anaïs Nin | D | devotion, tenderness
The enemy of a love is never outside, it's not a man or woman, it's what we lack in ourselves. | Anaïs Nin | D | ache, judgment
Electric flesh-arrows traversing the body. | Anaïs Nin | D | hunger
Living never wore one out so much as the effort not to live. | Anaïs Nin | D | freedom, ache
Creation which cannot express itself becomes madness. | Anaïs Nin | D | hunger, ache
I swim in the sky; I float; my body is full of flowers, flowers with fingers | Anaïs Nin | D | wonder, hunger
No coward soul is mine | Emily Brontë | D | defiance, faith
Cold in the earth—and the deep snow piled above thee | Emily Brontë, Remembrance | D | grief, longing
But a tyrant spell has bound me / And I cannot, cannot go. | Emily Brontë | D | surrender, ache
Yet I would lose no sting, would wish no torture less | Emily Brontë | D | devotion, ache
I can not live without my life! I can not live without my soul! | Emily Brontë, Wuthering Heights | D | grief, devotion
Only do not leave me in this abyss where I can not find you! | Emily Brontë, Wuthering Heights | D | longing, grief
Oh, I'm burning! I wish I were out of doors. | Emily Brontë, Wuthering Heights | D | freedom, hunger
I wish I were a girl again, half savage and hardy, and free | Emily Brontë, Wuthering Heights | D | freedom, longing
The moment her regard ceased, I would have torn his heart out and drank his blood! | Emily Brontë, Wuthering Heights | D | menace, devotion
I care for myself. The more solitary, the more friendless, the more unsustained I am, the more I will respect myself. | Charlotte Brontë, Jane Eyre | D | pride, solitude
I am no bird; and no net ensnares me: I am a free human being with an independent will, which I now exert to leave you. | Charlotte Brontë, Jane Eyre | D | freedom, defiance
I have as much soul as you — and full as much heart! | Charlotte Brontë, Jane Eyre | D | defiance, pride
He made me love him without looking at me. | Charlotte Brontë, Jane Eyre | D | longing, surrender
I would always rather be happy than dignified. | Charlotte Brontë, Jane Eyre | D | freedom
I believe while I tremble; I trust while I weep. | Charlotte Brontë, Villette | D | faith, ache
Better to be without logic than without feeling. | Charlotte Brontë, The Professor | D | hunger, defiance
Man's love is of man's life a thing apart, / 'Tis woman's whole existence. | Lord Byron, Don Juan | D | devotion, ache
What is hope? Nothing but the paint on the face of Existence | Lord Byron | D | grief, judgment
Oh Rome! My country! City of the soul! | Lord Byron, Childe Harold | D | longing, wonder
Throne of my lonely niche, my wealth, my love, my moonlight. | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion
My most sincere friend, my confidant, my very existence, my Sultan, my one and only love. | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion, surrender
I, lover of the tormented heart, Muhibbi of the eyes full of tears, I am happy. | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion, ache
O my love of black hair with bow-like eyebrows, with languorous perfidious eyes. | Sultan Suleiman (as Muhibbi), trans. Mansel | D | hunger, devotion
If I die you are my killer, O merciless, infidel woman. | Sultan Suleiman (as Muhibbi), trans. Mansel | D | surrender, ache
My Stanbul, my Karaman, my land of the Roman Caesars | Sultan Suleiman (as Muhibbi), trans. Mansel | D | devotion, wonder
She had waited all her life for something, and it had killed her when it found her. | Zora Neale Hurston, Their Eyes Were Watching God | D | grief, ache
It was not death she feared. It was misunderstanding. | Zora Neale Hurston, Their Eyes Were Watching God | D | solitude, ache
She had an inside and an outside now and suddenly she knew how not to mix them. | Zora Neale Hurston, Their Eyes Were Watching God | D | solitude, rebirth
No hour is ever eternity, but it has its right to weep. | Zora Neale Hurston, Their Eyes Were Watching God | D | grief, tenderness
She stood there until something fell off the shelf inside her. | Zora Neale Hurston, Their Eyes Were Watching God | D | grief
You'se something tuh make uh man forgit to git old and forgit tuh die. | Zora Neale Hurston, Their Eyes Were Watching God | D | devotion, wonder
So her soul crawled out from its hiding place. | Zora Neale Hurston, Their Eyes Were Watching God | D | rebirth, tenderness
Real gods require blood. | Zora Neale Hurston, Their Eyes Were Watching God | D | faith, menace
Your silence will not protect you. | Audre Lorde | D | defiance, warning
The woman's place of power within each of us is neither white nor surface; it is dark, it is ancient, and it is deep. | Audre Lorde | D | pride, faith
My anger has meant pain to me but it has also meant survival | Audre Lorde | D | fury, rebirth
We have to consciously study how to be tender with each other until it becomes a habit | Audre Lorde | D | tenderness
I am who I am, doing what I came to do, acting upon you like a drug or chisel | Audre Lorde | D | swagger, menace
Each time you love, love as deeply as if it were forever / Only, nothing is eternal. | Audre Lorde | D | devotion, grief
You have absorb'd me. | John Keats, to Fanny Brawne | D | devotion, surrender
I have no limit now to my love | John Keats, to Fanny Brawne | D | devotion
My Creed is Love and you are its only tenet | John Keats, to Fanny Brawne | D | devotion, faith
I cannot breathe without you. | John Keats, to Fanny Brawne | D | longing, surrender
With you, intimacy colours my voice. / Even 'hello' sounds like 'come here'. | Warsan Shire | D | hunger, tenderness
You are terrifying and strange and beautiful, someone not everyone knows how to love. | Warsan Shire | D | devotion, wonder
He knows all of my secrets and still wants to kiss me. | Warsan Shire | D | tenderness, devotion
Because I dived into the abyss I started to love the abyss of which I am made. | Clarice Lispector | D | rebirth, ache
And I want to be held down. I don't know what to do with the horrifying freedom that can destroy me. | Clarice Lispector | D | surrender, hunger
You don't understand music: you hear it. So hear me with your whole body. | Clarice Lispector | D | hunger, tenderness
At the bottom of everything there is the hallelujah. | Clarice Lispector | D | faith, wonder
Everything in the world began with a yes. | Clarice Lispector | D | wonder, surrender
I hear the mad song of a little bird and crush butterflies between my fingers. | Clarice Lispector | D | menace, wonder
'Hope' is the thing with feathers – That perches in the soul – | Emily Dickinson | D | faith, tenderness
Forever is composed of nows. | Emily Dickinson | D | wonder
A wounded deer leaps the highest. | Emily Dickinson | D | ache, rebirth
'Tis not that dying hurts us so — 'tis living hurts us more. | Emily Dickinson | D | grief, ache
Unable are the loved to die, for love is immortality. | Emily Dickinson | D | grief, devotion
Where thou art, that is home. | Emily Dickinson | D | devotion, longing
I'm not telling you a story so much as a shipwreck—the pieces floating, finally legible. | Ocean Vuong | D | grief, rebirth
Our mother tongue, then, is no mother at all—but an orphan. | Ocean Vuong | D | grief, solitude
Tell me we'll never get used to it. | Richard Siken | D | hunger, longing
Tell me how all this, and love too, will ruin us. | Richard Siken | D | devotion, menace
All human desire is poised on an axis of paradox, absence and presence its poles, love and hate its motive energies. | Anne Carson, Eros the Bittersweet | D | hunger, longing
The self forms at the edge of desire | Anne Carson, Eros the Bittersweet | D | hunger, rebirth
so close that your hand upon my chest is mine, / so close that your eyes close with my dreams. | Pablo Neruda, trans. Mark Eisner | D | devotion, tenderness
Let everything happen to you: beauty and terror. | Rainer Maria Rilke | D | surrender, wonder
Let this darkness be a bell tower / and you the bell. | Rainer Maria Rilke | D | surrender, rebirth
If the drink is bitter, turn yourself to wine. | Rainer Maria Rilke | D | rebirth, defiance
And if the world has ceased to hear you, / say to the silent earth: I flow. | Rainer Maria Rilke | D | solitude, freedom
Nothing is more unbearable, once one has it, than freedom. | James Baldwin | D | freedom, ache
everything is about reaching the ending except for the ending which is about wanting to go back to the start | fishandshesmygills on Tumblr | D | longing, grief
your soul deserved sunlight | isa b. (shared in web weavings) | D | tenderness, grief
`;
const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
const hid=s=>{let h=5381;for(const c of norm(s))h=((h<<5)+h+c.codePointAt(0))>>>0;return 's'+h.toString(36)};
window.PHRASES=RAW.split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('//')).map(l=>{const [p,by,s,t,w]=l.split(' | ').map(x=>(x||'').trim());
  return{id:hid(p),p,by:by||'',s:s==='D'?'deep':'living',t:(t||'').split(',').map(x=>x.trim()).filter(Boolean),w:w||''}});
window.PHRASE_ID=hid;
})();
