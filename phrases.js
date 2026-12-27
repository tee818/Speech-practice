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
The wonder is not that so many are ruined but that so many survive. | James Baldwin | D | grief, rebirth
The sea rises, the light fails, lovers cling to each other and children cling to us. | James Baldwin, Nothing Personal | D | devotion, grief
Love is a battle, love is a war; love is a growing up. | James Baldwin | D | devotion, ache
Passion is terrifying, it can rock you, change you, bring your head under | James Baldwin, Just Above My Head | D | hunger, surrender
without love, pleasure withers quickly, becomes a foul taste on the palate | James Baldwin, Just Above My Head | D | hunger, ache
Everyone wishes to be loved, but, in the event, nearly no one can bear it. | James Baldwin, Tell Me How Long the Train's Been Gone | D | longing, ache
Everyone desires love but also finds it impossible to believe that he deserves it. | James Baldwin, Tell Me How Long the Train's Been Gone | D | longing, ache
if one can live with one's own pain, then one respects the pain of others | James Baldwin, Tell Me How Long the Train's Been Gone | D | tenderness, ache
Love him and let him love you. | James Baldwin, Giovanni's Room | D | devotion, surrender
Somebody, your father or mine, should have told us that not many people have ever died of love. | James Baldwin, Giovanni's Room | D | grief, wit
People are trapped in history and history is trapped in them. | James Baldwin, Stranger in the Village | D | grief, judgment
The betrayal of a belief is not the same thing as ceasing to believe. | James Baldwin | D | faith, ache
Everything depends on how relentlessly one forces from experience the last drop, sweet or bitter | James Baldwin, Autobiographical Notes | D | hunger
People pay for what they do, and, still more, for what they have allowed themselves to become. | James Baldwin, No Name in the Street | D | judgment, warning
Despair is a sin. | James Baldwin | D | faith, defiance
Perhaps the turning point in one's life is realizing that to be treated like a victim is not necessarily to become one. | James Baldwin | D | defiance, rebirth
Maybe everything bad that happens to you makes you weaker, and so you can stand less and less. | James Baldwin, Giovanni's Room | D | ache, grief
You wanna fly, you got to give up the shit that weighs you down. | Toni Morrison, Song of Solomon | D | freedom
Freeing yourself was one thing; claiming ownership of that freed self was another. | Toni Morrison, Beloved | D | freedom, rebirth
Love is or it ain't. Thin love ain't love at all. | Toni Morrison, Beloved | D | devotion, judgment
Definitions belong to the definers, not the defined. | Toni Morrison, Beloved | D | defiance, pride
Don't ever think I fell for you, or fell over you. I didn't fall in love, I rose in it. | Toni Morrison, Jazz | D | devotion, pride
You your own best thing, Sethe. You are. | Toni Morrison, Beloved | D | tenderness, rebirth
Like any artist without an art form, she became dangerous. | Toni Morrison, Sula | D | menace, hunger
Love is never any better than the lover. | Toni Morrison, The Bluest Eye | D | judgment, ache
The function of freedom is to free someone else. | Toni Morrison | D | freedom, devotion
Me and you, we got more yesterday than anybody. We need some kind of tomorrow. | Toni Morrison, Beloved | D | longing, tenderness
He wants to put his story next to hers. | Toni Morrison, Beloved | D | devotion, tenderness
Sifting daylight dissolves the memory, turns it into dust motes floating in light. | Toni Morrison, Beloved | D | grief
What difference do it make if the thing you scared of is real or not? | Toni Morrison | D | ache, warning
i don't pay attention to the / world ending. / it has ended for me / many times / and began again in the morning. | Nayyirah Waheed, salt. | D | rebirth, grief
i bleed every month. but do not die. how am i not magic. | Nayyirah Waheed, salt. | D | pride, wonder
you broke the ocean in half to be here. only to meet nothing that wants you. | Nayyirah Waheed, salt. | D | grief, solitude
both. i want to stay. i want to leave. i am three oceans away from my soul. | Nayyirah Waheed, salt. | D | longing, ache
i have always been the woman of my dreams. | Nayyirah Waheed, salt. | D | pride, swagger
can we speak in flowers. / it will be easier for me to understand. | Nayyirah Waheed, salt. | D | tenderness
if someone does not want me it is not the end of the world. but if i do not want me. the world is nothing but endings. | Nayyirah Waheed, salt. | D | pride, ache
you. / not wanting me. / was / the beginning of me / wanting myself. | Nayyirah Waheed, salt. | D | rebirth, pride
poetry. / is the fire leaving my body. | Nayyirah Waheed, salt. | D | hunger
she asked ‘you are in love what does love look like’ to which i replied ‘like everything i’ve ever lost come back to me.’ | Nayyirah Waheed, salt. | D | devotion, wonder
if the ocean can calm itself so can you. we are both salt water mixed with air. | Nayyirah Waheed, salt. | D | tenderness, faith
The Earth would die / If the sun stopped kissing her. | Hafiz, as rendered by Daniel Ladinsky | D | devotion
Not loving is a letting go. / Listen, / The terrain around here / Is / Far too / Dangerous / For / That. | Hafiz, as rendered by Daniel Ladinsky | D | devotion, warning
Lean your sweet neck and mouth / Out of that dark nest where you hide, / I will pour effulgence into your mind. | Hafiz, as rendered by Daniel Ladinsky | D | hunger, tenderness
This sky / Where we live / Is no place to lose your wings / So love, love / Love. | Hafiz, as rendered by Daniel Ladinsky | D | freedom, devotion
The tide of my love has risen so high let me flood over you. | Hafiz, as rendered by Daniel Ladinsky | D | devotion, hunger
Nelly, I am Heathcliff — he's always, always in my mind | Emily Brontë, Wuthering Heights | D | devotion
Be with me always — take any form — drive me mad! | Emily Brontë, Wuthering Heights | D | longing, grief
Catherine Earnshaw, may you not rest as long as I am living! | Emily Brontë, Wuthering Heights | D | grief, fury
The murdered do haunt their murderers, I believe | Emily Brontë, Wuthering Heights | D | menace, grief
I have no pity! I have no pity! The more the worms writhe, the more I yearn to crush out their entrails! | Emily Brontë, Wuthering Heights | D | menace
Oh, if God would but give me strength to strangle him in my last agony, I'd go to hell with joy. | Emily Brontë, Wuthering Heights | D | fury, menace
I've dreamt in my life dreams that have stayed with me ever after | Emily Brontë, Wuthering Heights | D | wonder
Heaven did not seem to be my home; and I broke my heart with weeping to come back to earth | Emily Brontë, Wuthering Heights | D | longing, devotion
My great thought in living is himself. | Emily Brontë, Wuthering Heights | D | devotion
My love for Heathcliff resembles the eternal rocks beneath: a source of little visible delight, but necessary. | Emily Brontë, Wuthering Heights | D | devotion
If all else perished, and he remained, I should still continue to be | Emily Brontë, Wuthering Heights | D | devotion
Whatever our souls are made of, his and mine are the same | Emily Brontë, Wuthering Heights | D | devotion, wonder
My soul's bliss kills my body, but does not satisfy itself. | Emily Brontë, Wuthering Heights | D | hunger, ache
Will you forget me — will you be happy when I am in the earth? | Emily Brontë, Wuthering Heights | D | grief, longing
I'm tired, tired of being enclosed here. | Emily Brontë, Wuthering Heights | D | freedom, ache
You are worse than twenty foes, you poisonous friend! | Emily Brontë, Wuthering Heights | D | fury, judgment
I shouldn't care what you suffered. I care nothing for your sufferings. | Emily Brontë, Wuthering Heights | D | menace
Oh, God! It's a long fight, I wish it were over! | Emily Brontë, Wuthering Heights | D | ache
Proud people breed sad sorrows for themselves. | Emily Brontë, Wuthering Heights | D | judgment, warning
I assure you, a tiger, or a venomous serpent could not rouse terror in me equal to that which he wakens. | Emily Brontë, Wuthering Heights | D | menace
Oh, God, I know no joy as great as a moment of rushing into a new love, no ecstasy like that of a new love. | Anaïs Nin | D | hunger, wonder
The body is an instrument which only gives off music when it is used as a body. | Anaïs Nin | D | hunger
Always an orchestra, and just as music traverses walls, so sensuality traverses the body and reaches up to ecstasy. | Anaïs Nin | D | hunger
It is the gong of the orgasm. | Anaïs Nin | D | hunger
For you and for me the highest moment, the keenest joy, is not when our minds dominate but when we lose our minds | Anaïs Nin | D | surrender, hunger
Ecstasy is the moment of exaltation from wholeness! | Anaïs Nin | D | hunger, wonder
I refuse to live in the ordinary world as ordinary women. | Anaïs Nin | D | defiance, freedom
I will not adjust myself to the world. I am adjusted to myself. | Anaïs Nin | D | pride, defiance
I feel a fatigue at feeling, at the fervor of my dreams, the fever of my thought, the intensity of my hallucinations. | Anaïs Nin | D | ache
To withhold from living is to die ... the more you give of yourself to life the more life nourishes you. | Anaïs Nin | D | freedom, hunger
But for a woman, the climax is not in the birth, but in the moment when man rests inside of her. | Anaïs Nin | D | hunger, surrender
People living deeply have no fear of death. | Anaïs Nin | D | freedom, faith
Someday I'll be locked up for love insanity. | Anaïs Nin | D | devotion, wit
I have to be a Spanish savage at some time of the day. | Anaïs Nin | D | freedom, wit
Only in the fever of creation could she recreate her own lost life. | Anaïs Nin | D | rebirth, hunger
Twelve years weigh on a person like pounds of lead. | Clarice Lispector | D | grief
I have been sculpted into so many statues and haven't frozen in place | Clarice Lispector | D | rebirth, defiance
Yet around her things were living so violently sometimes. | Clarice Lispector, O Lustre | D | wonder
Courage however was deciding to start. | Clarice Lispector | D | rebirth
jealousy, it was jealousy, the cold hand mashing her slowly, squeezing her, diminishing her soul. | Clarice Lispector, Near to the Wild Heart | D | ache, fury
Freedom isn't enough. What I desire doesn't have a name yet. | Clarice Lispector, Near to the Wild Heart | D | hunger, freedom
there are so many things in me besides what I know, so many things always silent. Why unspeaking? | Clarice Lispector, Near to the Wild Heart | D | solitude
Oh God! Having just one life was so little. | Clarice Lispector | D | hunger
Could love be giving your own solitude to another? | Clarice Lispector | D | devotion, solitude
I'm an insurmountable mountain along my own path. | Clarice Lispector | D | ache
Living isn't courage, knowing that you're living, that's courage | Clarice Lispector, The Passion According to G.H. | D | wonder
By not being, I was. To the edge of what I wasn't, I was. | Clarice Lispector, The Passion According to G.H. | D | solitude
Oh, but to reach silence, what a huge effort of voice. | Clarice Lispector, The Passion According to G.H. | D | ache
I want to possess the atoms of time. | Clarice Lispector, Agua viva | D | hunger
I write as if to save somebody’s life. Probably my own. | Clarice Lispector, A Breath of Life | D | hunger, rebirth
Life is a kind of madness that death makes. | Clarice Lispector, A Breath of Life | D | grief
Suffering for a being deepens the heart within the heart. | Clarice Lispector, A Breath of Life | D | devotion, ache
I don't have anything to nourish me: I eat myself | Clarice Lispector, A Breath of Life | D | hunger, solitude
And I scream: I feel, I suffer, I am happy, I am moved. | Clarice Lispector, A Breath of Life | D | hunger, wonder
More than anything, I search for myself in my great void. | Clarice Lispector, A Breath of Life | D | solitude
Sometimes writing a single line is enough to save your own heart. | Clarice Lispector, A Breath of Life | D | rebirth
One monkey don't stop no show! | Black saying (Proverbicals) | L | swagger, defiance | when one person drops out and you're going on without them
God does not bless mess. | Black saying (Proverbicals) | L | judgment, faith | when someone wants a blessing on something crooked
Love don't love nobody. | Black saying (Proverbicals) | L | ache, warning | when love just hurt somebody and they're surprised
We ain't what we want to be; we ain't what we gonna be; but thank God, we ain't what we was. | Black saying (Proverbicals) | L | rebirth, faith | when you're not there yet but you've come a long way
It takes a heap of licks to strike a nail in the dark. | Black saying (Proverbicals) | L | faith, ache | when something hard is taking many tries
When I get on you I am going to pay you for old and new. | Black saying (Proverbicals) | L | menace, warning | when they've been getting away with things for a while
You better go on somewhere with that! | Black saying (Proverbicals) | L | defiance, wit | when someone brings you nonsense
God can do anything but fail. | Black saying (Proverbicals) | L | faith | when nothing else is holding you up
Girl, have several seats. | Black saying (Proverbicals) | L | judgment, wit | when someone is doing way too much
A empty wagon makes a lot of noise. | Black saying (Proverbicals) | L | judgment, wit | when the loudest one has the least to say
Mothers raise their daughters and let their sons grow up. | Black saying (Proverbicals) | L | judgment | when a grown man still can't do for himself
Old Satan couldn't get along without plenty of help. | Black saying (Proverbicals) | L | judgment, warning | when somebody helped the trouble along
Stop crying before I give you something to cry about. | Black mama saying (MadameNoire) | L | menace, wit
You got McDonald’s money? | Black mama saying (MadameNoire) | L | wit | when someone wants what they can't pay for
We got food at the house. | Black mama saying (MadameNoire) | L | wit, judgment | when someone wants to spend when there's no need
I do not care what their mama does. I am not their mama. | Black mama saying (MadameNoire) | L | defiance, wit | when someone points to what others are allowed to do
Even a broke clock is right twice a day. | Black mama wisdom (Defender Network) | L | wit, judgment | when someone who's usually wrong gets one right
You ain't got a pot nor window. | Black saying (Defender Network) | L | wit, judgment | when someone has big plans and nothing under them
You don't know nuthin' 'bout dat, see. | Black saying (Defender Network) | L | swagger, pride | when an elder shows they still have it
Fix it, Jesus. | Black saying (Defender Network) | L | faith, surrender | when things seem past fixing
A whole nutha level | Black saying (Defender Network) | L | swagger, wonder | when something goes far past what you expected
Mouths don't empty themselves unless ears are sympathetic and knowing. | Zora Neale Hurston, Mules and Men | D | tenderness, solitude
Many a man thinks he is making something when he's only changing things around. | Zora Neale Hurston, Mules and Men | D | judgment, wit
Belief in magic is older than writing. So nobody knows how it started. | Zora Neale Hurston, Mules and Men | D | faith, wonder
I am made, crudely, for success. | Sylvia Plath, Journals | D | pride, hunger
To the person in the bell jar, blank and stopped as a dead baby, the world itself is the bad dream. | Sylvia Plath, The Bell Jar | D | grief, solitude
If you expect nothing from somebody you are never disappointed. | Sylvia Plath, The Bell Jar | D | ache, warning
Woman-haters were like gods: invulnerable and chock-full of power. | Sylvia Plath, The Bell Jar | D | judgment, fury
There must be quite a few things a hot bath won't cure, but I don't know many of them. | Sylvia Plath, The Bell Jar | D | tenderness, wit
Every woman adores a Fascist | Sylvia Plath, Daddy | D | menace, surrender
There's a stake in your fat black heart | Sylvia Plath, Daddy | D | fury, menace
Now I am a lake. | Sylvia Plath | D | surrender, solitude
The moon is no door. | Sylvia Plath, The Moon and the Yew Tree | D | solitude, grief
I'm a riddle in nine syllables | Sylvia Plath, Metaphors | D | wonder, wit
I have been flickering, off, on, off, on. | Sylvia Plath | D | ache
I do it so it feels real. | Sylvia Plath, Lady Lazarus | D | ache, defiance
I am terrified by this dark thing | Sylvia Plath, Elm | D | ache, warning
I, too, am America. | Langston Hughes, I, Too | D | pride, defiance
They'll see how beautiful I am | Langston Hughes, I, Too | D | pride
My soul has grown deep like the rivers. | Langston Hughes, The Negro Speaks of Rivers | D | pride, faith
What happens to a dream deferred? | Langston Hughes, Harlem | D | longing, warning
Life is a broken-winged bird | Langston Hughes, Dreams | D | grief, longing
Love is a naked shadow | Langston Hughes, Song for a Dark Girl | D | grief, ache
I am not free while any woman is unfree, even when her shackles are very different from my own. | Audre Lorde, The Uses of Anger | D | freedom, devotion
Each time you love, love as deeply as if it were forever | Audre Lorde | D | devotion
Only, nothing is eternal. | Audre Lorde | D | grief
I feel therefore I can be free. | Audre Lorde, Poetry Is Not a Luxury | D | freedom
Poetry is not only dream or vision, it is the skeleton architecture of our lives. | Audre Lorde, Poetry Is Not a Luxury | D | wonder, pride
Caring for myself is not self-indulgence, it is self-preservation, and that is an act of political warfare. | Audre Lorde, A Burst of Light | D | defiance, pride
Overextending myself is not stretching myself. | Audre Lorde, A Burst of Light | D | warning, tenderness
Every woman has a well-stocked arsenal of anger potentially useful against those oppressions | Audre Lorde, The Uses of Anger | D | fury, defiance
Life was treasure. The only treasure. | Octavia E. Butler, Imago | D | wonder, hunger
Sometimes, one must become a master to avoid becoming a slave. | Octavia E. Butler, Wild Seed | D | menace, defiance
Different is dangerous. It might kill you. | Octavia E. Butler, Dawn | D | warning
All that you touch You Change. | Octavia E. Butler, Parable of the Sower | D | wonder, rebirth
Freedom is dangerous, Cory, but it's precious, too. | Octavia E. Butler, Parable of the Sower | D | freedom, warning
Belief will not save you. | Octavia E. Butler, Parable of the Talents | D | warning, judgment
A tree / Cannot grow / In its parents' shadows. | Octavia E. Butler, Parable of the Sower | D | freedom, rebirth
Stop acting so small. You are the universe in ecstatic motion. | attributed to Rumi (Goodreads) | D | pride, wonder
What you seek is seeking you. | attributed to Rumi (Goodreads) | D | longing, faith
Don’t grieve. Anything you lose comes round in another form. | attributed to Rumi (Goodreads) | D | grief, faith
If you are irritated by every rub, how will your mirror be polished? | attributed to Rumi (Goodreads) | D | judgment, rebirth
Forget safety. Live where you fear to live. Destroy your reputation. Be notorious. | attributed to Rumi (Goodreads) | D | freedom, defiance
My soul is from elsewhere, I'm sure of that, and I intend to end up there. | attributed to Rumi (Goodreads) | D | longing, faith
Sell your cleverness and buy bewilderment. | attributed to Rumi (Goodreads) | D | wonder, surrender
Lovers don't finally meet somewhere. They're in each other all along. | attributed to Rumi (Goodreads) | D | devotion
Where there is ruin, there is hope for a treasure. | attributed to Rumi (Goodreads) | D | rebirth, faith
Let yourself be drawn by the stronger pull of that which you truly love. | attributed to Rumi (Goodreads) | D | devotion, surrender
The wound is the place where the Light enters you. | attributed to Rumi (Goodreads) | D | rebirth, ache
Don't be satisfied with stories, how things have gone with others. Unfold your own myth. | attributed to Rumi (Goodreads) | D | freedom, pride
Your pain is the breaking of the shell that encloses your understanding. | Kahlil Gibran, The Prophet | D | ache, rebirth
Love knows not its own depth until the hour of separation. | Kahlil Gibran, The Prophet | D | longing, grief
Half of what I say is meaningless, but I say it so that the other half may reach you. | Kahlil Gibran, Sand and Foam | D | tenderness, wit
Strange that creatures without backbones have the hardest shells. | Kahlil Gibran, Sand and Foam | D | judgment, wit
You are your own forerunner, and the towers you have builded are but the foundation of your giant-self. | Kahlil Gibran, The Forerunner | D | pride, rebirth
My enemy said to me, 'Love your enemy.' And I obeyed him and loved myself. | Kahlil Gibran | D | wit, pride
Love gives naught but itself and takes naught but from itself. | Kahlil Gibran, The Prophet | D | devotion
My loneliness was born when men praised my talkative faults and blamed my silent virtues. | Kahlil Gibran, Sand and Foam | D | solitude
God did not give me my life to throw away. | Charlotte Brontë, Jane Eyre | D | pride, faith
You think wrong! — I have as much soul as you — and full as much heart! | Charlotte Brontë, Jane Eyre | D | defiance, pride
I scorn the counterfeit sentiment you offer | Charlotte Brontë, Jane Eyre | D | judgment, defiance
Conventionality is not morality. Self-righteousness is not religion. | Charlotte Brontë, Jane Eyre | D | judgment
Nobody knows how many rebellions besides political rebellions ferment in the masses of life which people earth. | Charlotte Brontë, Jane Eyre | D | defiance, wonder
Poets should be ashamed to die before they kiss the sun. | Nikki Giovanni | D | hunger, wonder
Poets must live in misery and ecstasy, to sing a song with the katydids. | Nikki Giovanni | D | hunger, ache
Black love is Black wealth | Nikki Giovanni | D | pride, devotion
let's build what we become when we dream | Nikki Giovanni | D | rebirth, wonder
if it does not delight discard the heart for poetry is joy | Nikki Giovanni | D | freedom
Drowning is not so pitiful / As the attempt to rise. | Emily Dickinson | D | ache, grief
Heart, we will forget him! / You and I, to-night! | Emily Dickinson | D | grief, longing
I never hear the word 'escape' / Without a quicker blood | Emily Dickinson | D | freedom, hunger
Not with a Club, the Heart is broken / Nor with a Stone | Emily Dickinson | D | grief, ache
A death-blow is a life-blow to some | Emily Dickinson | D | rebirth
I reason, earth is short, / And anguish absolute. | Emily Dickinson | D | grief
Mine enemy is growing old | Emily Dickinson | D | menace, judgment
What is the main thing in love? To know and to hide. | Marina Tsvetaeva | D | devotion, ache
The passion for the hidden — the passion for the revealed. | Marina Tsvetaeva | D | hunger
A deception that elevates us is dearer than a host of low truths. | Marina Tsvetaeva | D | wonder
The moment we choose to love we begin to move towards freedom | bell hooks, Outlaw Culture | D | freedom, devotion
People with healthy self-esteem do not need to create pretend identities. | bell hooks, Rock My Soul | D | pride, judgment
grief is perhaps the last and final translation of love. | Ocean Vuong | D | grief, devotion
Two days - today without my mother, and yesterday, when she was alive. | Ocean Vuong | D | grief
They say nothing lasts forever but they're just scared it will last longer than they can love it. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | devotion, ache
I miss you more than I remember you. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | longing, grief
Sometimes being offered tenderness feels like the very proof that you've been ruined. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | ache, tenderness
Because the sunset, like survival, exists only on the verge of its own disappearing. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | wonder, grief
Too much joy, I swear, is lost in our desperation to keep it. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | ache, longing
What were you before you met me? / I think I was drowning / And what are you now? / Water | Ocean Vuong, On Earth We're Briefly Gorgeous | D | devotion, rebirth
To be a monster is to be a hybrid signal, a lighthouse: both shelter and warning at once. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | menace, tenderness
I am writing you from inside a body that used to be yours. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | grief, tenderness
I'm sorry I keep saying How are you? when I really mean Are you happy? | Ocean Vuong, On Earth We're Briefly Gorgeous | D | tenderness, ache
Green was the silence, wet was the light, / the month of June trembled like a butterfly. | Pablo Neruda, 100 Love Sonnets | D | wonder, tenderness
so I wait for you like a lonely house / till you will see me again and live in me. / Till then my windows ache. | Pablo Neruda, 100 Love Sonnets | D | longing, solitude
I crave your mouth, your voice, your hair. / Silent and starving, I prowl through the streets. | Pablo Neruda, 100 Love Sonnets | D | hunger, longing
Love is a clash of lightnings | Pablo Neruda, 100 Love Sonnets | D | hunger
I touched you and my life stopped | Pablo Neruda, 100 Love Sonnets | D | devotion, surrender
Like a jar you housed infinite tenderness | Pablo Neruda, 100 Love Sonnets | D | tenderness
I want / To do with you what spring does with the cherry trees. | Pablo Neruda, Twenty Love Poems | D | hunger, tenderness
I loved her, and sometimes she loved me too. | Pablo Neruda, Twenty Love Poems | D | grief, ache
I love what I do not have. You are so far. | Pablo Neruda, Twenty Love Poems | D | longing
There were thirst and hunger, and you were the fruit. | Pablo Neruda, Twenty Love Poems | D | hunger
Love is so short, forgetting is so long. | Pablo Neruda, Twenty Love Poems | D | grief, longing
There is no greater agony than bearing an untold story inside you. | Maya Angelou | D | ache, hunger
When someone shows you who they are believe them the first time. | Maya Angelou | D | warning, judgment
Music was my refuge. I could crawl into the space between the notes and curl my back to loneliness. | Maya Angelou | D | solitude, tenderness
You may not control all the events that happen to you, but you can decide not to be reduced by them. | Maya Angelou | D | defiance, pride
Have enough courage to trust love one more time and always one more time. | Maya Angelou | D | devotion, faith
Never make someone a priority when all you are to them is an option. | Maya Angelou | D | pride, warning
You alone are enough. You have nothing to prove to anybody. | Maya Angelou | D | pride
Everything in the universe has a rhythm, everything dances. | Maya Angelou | D | wonder
My springtime, my merry faced love, my daytime, my sweetheart, laughing leaf | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion, tenderness
My woman of the beautiful hair, my love of the slanted brow, my love of eyes full of misery | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion, hunger
My plants, my sweet, my rose, the one only who does not distress me in this room | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion, tenderness
I'll sing your praises always | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion
My Badakhshan, my Baghdad and Khorasan | Sultan Suleiman (as Muhibbi), to Hürrem | D | devotion, wonder
Pride feels no pain. | Black family saying (USC Folklore Archives) | L | pride | when you're putting up with discomfort because you're proud of how you're carrying yourself
A man with one watch always knows what time it is, but a man with two watches is never sure. | Southern saying (USC Folklore Archives) | L | wit, judgment | when too many opinions are making you doubt
You smell like outside. | Black mama saying (Celebree) | L | wit
You better fix your face. | Black mama saying (Celebree) | L | warning, menace | when someone's attitude shows on their face
You make your bed hard, you gotta lay in it. | Black saying (Rickey Smiley) | L | judgment, warning | when somebody's choices come back on them
It takes a strong woman to fill that cup. | Black saying (Rickey Smiley) | L | pride | when you honor a woman who's carried a lot
Go sit down somewhere. | Black saying (Rickey Smiley) | L | judgment, warning | when someone is doing too much
You can get glad in the same pants you got mad in. | Southern mama saying (Matador) | L | wit, warning | when someone storms off mad
Worrying is like sitting in a rockin' chair. It don't get you no further down the road. | Southern mama saying (Matador) | L | wit, faith
They'd tear out a stop sign to argue with the hole. | Southern saying (Matador) | L | wit, judgment | when someone will argue about anything
She could beat her own gums to death. | Southern saying (Matador) | L | wit, judgment | when someone talks without stopping
That's a lie and the truth ain't in it. | Black elder saying (Defender Network) | L | judgment, wit | when you're calling out a straight lie
If I had your hand I'd turn mine in. | Black elder saying (Defender Network) | L | wit | when someone else got lucky
He tryin' to put a five-dollar hat on a nickel head. | Black elder saying (Defender Network) | L | judgment, wit | when someone is pretending to be more than they are
I'd drink a tub of yo' baff water. | Black elder saying (Defender Network) | L | hunger, wit | when someone is just that fine
Fine as all-da-be-damn. | Black elder saying (Defender Network) | L | hunger, swagger | when someone is unbelievably fine
If you don't shush, I'll slap the taste out of yo' mouth. | Black elder saying (Defender Network) | L | menace, wit
Chile, I'll whip the Black off you. | Black elder saying (Defender Network) | L | menace, wit
Is pig pork? | Black elder saying (Defender Network) | L | wit, swagger | when the answer is obviously yes
Peacock hide him foot when him hear 'bout him tail. | Jamaican proverb (National Library of Jamaica) | L | judgment, wit | when proud people get touchy about their weak spot
Chicken merry, hawk deh near. | Jamaican proverb (National Library of Jamaica) | L | warning | when everything feels too sweet and you should watch your back
Yu shake man han, but yu noh shake im hawt. | Jamaican proverb (National Library of Jamaica) | L | warning | when a friendly face doesn't show you what's inside
Ole fiyah tick easy fe ketch. | Jamaican proverb (National Library of Jamaica) | L | longing, warning | when an old flame starts calling again
Wha sweet a mout' hat a belly. | Jamaican proverb (National Library of Jamaica) | L | warning, hunger | when something tempting is going to cost you
Pit inna de sky, it fall inna yuh y'eye. | Jamaican proverb (National Library of Jamaica) | L | warning, judgment | when what someone does to others is coming back
Me come yah fe drink milk, me noh come yah fe count cow. | Jamaican proverb (National Library of Jamaica) | L | wit, defiance | when you're minding your own business
Ebry dyay debble help teef; wan dyah Gad wi help watchman. | Jamaican proverb (National Library of Jamaica) | L | faith, judgment | when wrongdoers are winning for now
Cack mowt kill cack. | Jamaican proverb (National Library of Jamaica) | L | warning | when someone's bragging is about to ruin them
Waant aal, lose aal. | Jamaican proverb (National Library of Jamaica) | L | warning, hunger | when greed is about to cost everything
Wanti wanti cyaan getti, an' getti getti noh wanti. | Jamaican proverb (National Library of Jamaica) | L | longing, wit | when you can't get what you want and don't want what you have
Fiyah deh a muss-muss tail, him tink a cool breeze. | Jamaican proverb (National Library of Jamaica) | L | warning, wit | when someone can't see the danger right behind them
You may shoot me with your words, / You may cut me with your eyes | Maya Angelou, Still I Rise | D | defiance, pride
But still, like air, I'll rise. | Maya Angelou, Still I Rise | D | defiance, rebirth
They fought too hard, they loved too well. | Maya Angelou | D | grief, devotion
My crime is I’m alive to tell. | Maya Angelou | D | defiance, grief
Sweet is the god but still I am in agony and far from my strength. | Sappho, trans. Willis Barnstone | D | ache, surrender
Virginity, virginity, when you leave me, where do you go? | Sappho, trans. Willis Barnstone | D | longing, grief
Eros has shaken my mind, wind sweeping down the mountain on oaks | Sappho, trans. Stanley Lombardo | D | hunger, surrender
The moon has set, / And the Pleiades. / The hour has gone by. / I sleep alone. | Sappho, trans. Stanley Lombardo | D | solitude, longing
Like the sweet apple reddening on the topmost branch | Sappho, trans. Stanley Lombardo | D | hunger, longing
When wrath runs rampage in your heart you must hold still that rambunctious tongue! | Sappho, trans. Suzy Q. Groden | D | fury, warning
You only have to let the soft animal of your body love what it loves. | Mary Oliver, Wild Geese | D | surrender, tenderness
Listen. Are you breathing just a little and calling it a life? | Mary Oliver | D | hunger, judgment
I don't want to end up simply having visited this world. | Mary Oliver, When Death Comes | D | hunger, longing
Keep some room in your heart for the unimaginable. | Mary Oliver, Evidence | D | wonder, faith
I believe in kindness. Also in mischief. | Mary Oliver, Evidence | D | wit, tenderness
You can have the other words—chance, luck, coincidence, serendipity. I'll take grace. | Mary Oliver | D | faith
You want to cry aloud for your mistakes. | Mary Oliver | D | grief, ache
Tell me, what is it you plan to do with your one wild and precious life? | Mary Oliver, The Summer Day | D | freedom, hunger
Instructions for living a life: Pay attention. Be astonished. Tell about it. | Mary Oliver, Red Bird | D | wonder
Raise your words, not voice. It is rain that grows flowers, not thunder. | attributed to Rumi (Goodreads) | D | tenderness, judgment
You were born with wings, why prefer to crawl through life? | attributed to Rumi (Goodreads) | D | freedom, defiance
When you do things from your soul, you feel a river moving in you, a joy. | attributed to Rumi (Goodreads) | D | wonder, freedom
Bread does not nourish me, dawn disrupts me | Pablo Neruda, 100 Love Sonnets | D | hunger, longing
You are the trembling of time, that passes | Pablo Neruda, 100 Love Sonnets | D | tenderness, grief
Tonight I can write the saddest lines | Pablo Neruda, Twenty Love Poems | D | grief
The birds of night peck at the first stars that flash like my soul when I love you. | Pablo Neruda, Twenty Love Poems | D | devotion, wonder
I know faces, because I look through the fabric my own eye weaves, and behold the reality beneath. | Kahlil Gibran, The Madman | D | judgment, wonder
If you sing of beauty though alone in the heart of the desert you will have an audience. | Kahlil Gibran, Sand and Foam | D | solitude, faith
This is a terrible hour, but it is often that darkest point which precedes the rise of day. | Charlotte Brontë, Shirley | D | faith, rebirth
Yu cyaan sidung pahn cow bak cuss cow kin. | Jamaican proverb (National Library of Jamaica) | L | judgment, warning | when someone bad-mouths the one who's carrying them
Payshent man ride danki. | Jamaican proverb (National Library of Jamaica) | L | faith | when you're waiting your turn and you know it's coming
A truth is to be known always, to be uttered sometimes. | Kahlil Gibran, Sand and Foam | D | judgment, solitude
At times the hiding (shame) overpowers the knowing (passion). | Marina Tsvetaeva | D | ache, hunger
As a rule, be more. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | pride, freedom
Remember: The rules, like streets, can only take you to known places. | Ocean Vuong, On Earth We're Briefly Gorgeous | D | freedom, defiance
Every day you play with the light of the universe. | Pablo Neruda, Twenty Love Poems | D | wonder, devotion
I am the darker brother. | Langston Hughes, I, Too | D | pride
Without community there is no liberation. | Audre Lorde | D | freedom, devotion
Wha gawn bad a maanin, cyaan kum gud a evelin. | Jamaican proverb (National Library of Jamaica) | L | warning, grief | when something started wrong and can't be patched now
If yu noh mash ants, yu noh fine him guts. | Jamaican proverb (National Library of Jamaica) | L | judgment | when you only learn who someone is once you're close
Big blanket mek man sleep late. | Jamaican proverb (National Library of Jamaica) | L | warning, wit | when comfort is making someone lazy
Wha rain can't full, dew can't full. | Guyanese proverb (Brown Girl Magazine) | L | judgment, wit | when the big try already failed
Nah tek fiyah stick ah night for wha you can see in the day. | Guyanese proverb (Brown Girl Magazine) | L | warning, wit | when someone ignores what's plain in front of them
Who does eat fiyah does shit cold. | Guyanese proverb (Brown Girl Magazine) | L | warning, menace | when someone wouldn't listen
Cat foot soft but he does scratch hard. | Guyanese proverb (Brown Girl Magazine) | L | warning, menace | when someone sweet is underestimated
If oil ah float, watah deh ah bottom. | Guyanese proverb (Brown Girl Magazine) | L | wit, judgment | when one small sign gives the whole thing away
After laugh come cry. | Guyanese proverb (Brown Girl Magazine) | L | ache, warning | when joy feels too good to last
Every bush ah man night time. | Guyanese proverb (Brown Girl Magazine) | L | ache, wit | when fear is making everything look bigger
Fish and cast-net nah friend. | Guyanese proverb (Brown Girl Magazine) | L | judgment, wit | when two people will never get along
One one dutty does mek dam. | Guyanese proverb (Brown Girl Magazine) | L | faith, wit | when small steps are adding up
Moon ah run till daylight ketch am. | Guyanese proverb (Brown Girl Magazine) | L | warning, menace | when someone thinks they got away with it
Nah every big head get sense. | Guyanese proverb (Brown Girl Magazine) | L | wit, judgment | when someone looks smart but isn't
Nah tek yuh mattie eye fuh see. | Guyanese proverb (Brown Girl Magazine) | L | wit, freedom | when you're hearing it secondhand
Nah put all two foot in di river if yuh want see how deep. | Guyanese proverb (Brown Girl Magazine) | L | warning, wit | when you're about to go all in too fast
Turtle nah want trouble, mek he walk with he house pon he back. | Guyanese proverb (Brown Girl Magazine) | L | wit, warning | when you're carrying your own protection
If you nah hear, you guh feel. | Guyanese proverb (Brown Girl Magazine) | L | warning, menace | when someone won't take the warning
All skin teeth nah laugh. | Guyanese proverb (Brown Girl Magazine) | L | warning, judgment | when someone's smile doesn't sit right
Monkey turn captain. | Guyanese proverb (Brown Girl Magazine) | L | wit, judgment | when a clown just got put in charge
If meh bin know, always deh behind di door. | Guyanese proverb (Brown Girl Magazine) | L | wit, judgment | when someone says they didn't know
Sorry fah magga dog, magga dog turn round bite you. | Guyanese proverb (Brown Girl Magazine) | L | warning, ache | when kindness got bitten
When man mek sugar, he mattie ah suck am. | Guyanese proverb (Brown Girl Magazine) | L | wit, judgment | when people show up only for the sweet part
You tell Tara and Tara tell Tara. | Guyanese proverb (Brown Girl Magazine) | L | wit, warning | when you know a secret won't stay one
Wha does hurt eye does mek nose run watah. | Guyanese proverb (Brown Girl Magazine) | L | tenderness, ache | when one of yours gets hurt and you feel it
Wha sweet ah goat mouth does sour he backside. | Guyanese proverb (Brown Girl Magazine) | L | warning, wit | when pleasure now will cost later
When bird fly too fast, he pass he nest. | Guyanese proverb (Brown Girl Magazine) | L | warning, longing | when you're moving too fast to land
One man money mek too much man cry. | Guyanese proverb (Brown Girl Magazine) | L | judgment, wit | when the money brings out the mourners
Yuh diggin hole to fill hole. | Guyanese proverb (Brown Girl Magazine) | L | wit, judgment | when the fix is making it worse
Gi Jack he jacket. | Guyanese proverb (Brown Girl Magazine) | L | pride, judgment | when someone deserves their credit
Good livin nah long life. | Guyanese proverb (Brown Girl Magazine) | L | wit, warning | when comfort is mistaken for health
Nah cut yuh nose fuh spile yuh face. | Guyanese proverb (Brown Girl Magazine) | L | warning, wit | when anger is about to hurt you more than them
Ole fiyah does ketch flame quick. | Guyanese proverb (Brown Girl Magazine) | L | longing, hunger | when an old love is warming back up
If dutty deh ah roof top, yuh barrel ah ketch am. | Guyanese proverb (Brown Girl Magazine) | L | warning, judgment | when children are picking up what they see
Easy snake does bite hot. | Guyanese proverb (Brown Girl Magazine) | L | menace, warning | when the quiet one is the danger
If snake bite ya and yuh see lizard, yuh does run. | Guyanese proverb (Things Guyana) | L | ache, warning | when an old hurt makes you jumpy
When ya hand in lion mouth, tek time draw it out. | Guyanese proverb (Things Guyana) | L | warning, wit | when you're in danger and need to move careful
Wanti all, getti none. | Guyanese proverb (Things Guyana) | L | warning, wit | when greed is about to cost everything
Cockroach nah get no right in fowl party. | Guyanese proverb (Things Guyana) | L | warning, judgment | when someone is where they don't belong
New broom sweep clean, but old broom know de corner. | Guyanese proverb (Things Guyana) | L | pride, wit | when the new thing is shiny but the old one knows
Cold water does cool hot iron. | Guyanese proverb (Things Guyana) | L | tenderness, wit | when somebody needs to calm down
Empty barrel mek de most noise. | Guyanese proverb (Things Guyana) | L | judgment, wit | when the loudest person knows the least
Yuh gon learn, either in joke or in cry. | Guyanese proverb (Things Guyana) | L | warning, menace | when a lesson is coming either way
Every bread have a cheese. | Trinidadian saying (Matador Network) | L | tenderness, wit | when someone thinks nobody's meant for them
Yuh cyah make love on hungry belly. | Trinidadian saying (Matador Network) | L | wit, judgment | when love is trying to pay the rent
To boil down like bhaji. | Trinidadian saying (Matador Network) | L | wit, tenderness | when someone's rage suddenly goes soft
Higher monkey climb, the more he show he ass. | Trinidadian saying (Matador Network) | L | judgment, wit | when success is showing who someone really is
Playing dead to ketch corbeau alive. | Trinidadian saying (Matador Network) | L | menace, wit | when you're letting them think you don't know
Yuh cyah play mas if yuh fraid powder. | Trinidadian saying (Matador Network) | L | defiance, swagger | when someone wants the fun but not the mess
When yuh neighbor house on fire, wet yours. | Trinidadian saying (Matador Network) | L | warning, wit | when trouble is next door
When de mark buss. | Trinidadian saying (Matador Network) | L | menace, wit | when the secret finally comes out
Crapaud smoke yuh pipe. | Trinidadian saying (Matador Network) | L | menace, wit | when someone is in deep trouble now
Take in front before in front take yuh. | Trinidadian saying (Matador Network) | L | warning, wit | when it's better to confess first
Dog doh make cat. | Trinidadian saying (Matador Network) | L | wit, judgment | when the child is just like the parent
Yuh fadder is a glassmaker or wha? | Trinidadian saying (Matador Network) | L | wit, swagger | when someone is blocking your view
I wasn't invited to the wedding so doh invite me to the funeral. | Trinidadian saying (Matador Network) | L | defiance, ache | when they left you out and now they need you
Hog run for him life, dog run for him character. | Bahamian proverb (Wikiquote) | L | wit, judgment | when everyone is running for different reasons
Dead hog no fear boiling water. | Bahamian proverb (Wikiquote) | L | defiance, grief | when there's nothing left to lose
Cockroach nebber so drunk he no crossy fowl-yard. | Bahamian proverb (Wikiquote) | L | wit, warning | when even reckless people know their limits
When cockroach gib dance, him no ax fowl. | Bahamian proverb (Wikiquote) | L | warning, wit | when the invitation has a motive
Ole firestick no hard fo catch. | Bahamian proverb (Wikiquote) | L | longing, hunger | when an old flame is easy to light
Fattening frog for snake. | Bahamian proverb (Wikiquote) | L | warning, ache | when you're feeding someone who'll turn on you
Fisherman never smell he own basket. | Bahamian proverb (Wikiquote) | L | judgment, wit | when someone can't see their own faults
Some man bu'n dem hand when they only mean to warm dem. | Bahamian proverb (Wikiquote) | L | ache, warning | when good intentions got you burned
Stone at sea bottom no know sun hot. | Bahamian proverb (Wikiquote) | L | judgment, ache | when someone comfortable judges your struggle
Spider and fly no make bargain. | Bahamian proverb (Wikiquote) | L | menace, warning | when there's no deal with someone who wants to eat you
Greedy choke puppy. | Bahamian proverb (Wikiquote) | L | warning, wit | when greed is about to backfire
Hungry fowl wake soon. | Bahamian proverb (Wikiquote) | L | hunger, pride | when need is getting you up early
Trouble nebber blow shell. | Bahamian proverb (Wikiquote) | L | warning, ache | when trouble came with no warning
Cuss cuss no bore hole in skin. | Bahamian proverb (Wikiquote) | L | defiance, swagger | when their words can't touch you
Sleep hab no massa. | Bahamian proverb (Wikiquote) | L | freedom, tenderness | when rest comes on its own time
Hot needle burn thread. | Bahamian proverb (Wikiquote) | L | warning, wit | when rushing is ruining it
Shoe know if stocking hab hole. | Bahamian proverb (Wikiquote) | L | ache, solitude | when only you know what's really wrong
Lizard no plant corn but him hab plenty. | Bahamian proverb (Wikiquote) | L | judgment, wit | when someone eats without working
Seven year no nough to wash speckle off guinea hen' back. | Bahamian proverb (Wikiquote) | L | judgment, wit | when someone will never change
Hand go, hand come. | Bahamian proverb (Wikiquote) | L | faith, warning | when what you give comes back
Rain nebber fall at one man door. | Bahamian proverb (Wikiquote) | L | tenderness, faith | when you feel like you're the only one suffering
Wha sweeten yu mouth goin bitter yu tail. | Bahamian proverb (Wikiquote) | L | warning, wit | when the flattery is too sweet
When you think is bush, is people. | Vincentian proverb (One News St Vincent) | L | warning, wit | when you think no one is watching
Hog been ask e moma why e mouth long so, e moma say wait, your time ah come. | Vincentian proverb (One News St Vincent) | L | wit, warning | when a young one judges what they haven't lived
Throw sprat to catch whale. | Vincentian proverb (One News St Vincent) | L | menace, wit | when a small bait will draw out the big truth
Mouth open, story jump out. | Vincentian proverb (One News St Vincent) | L | wit, warning | when someone talks too freely
What is a joke for school children might be death for the crapaud. | Vincentian proverb (One News St Vincent) | L | ache, warning | when your joke is somebody else's wound
See me and come live with me are two different things. | Vincentian proverb (One News St Vincent) | L | judgment, wit | when you only know them from a distance
Take time and kill ants and you will find its belly. | Vincentian proverb (One News St Vincent) | L | faith, pride | when patience will get you there
Mother prime say it won't always be so. | Vincentian proverb (One News St Vincent) | L | faith, tenderness | when it's hard right now
Where horse reach, donkey go reach. | Vincentian proverb (One News St Vincent) | L | defiance, pride | when they think you can't get where they are
One day go be conquer day. | Vincentian proverb (One News St Vincent) | L | defiance, faith | when you've been held down too long
Today for you, tomorrow for me. | Vincentian proverb (One News St Vincent) | L | faith, menace | when it's their turn now but yours is coming
Weh eye nah see, heart nah grieve. | Vincentian proverb (One News St Vincent) | L | ache, tenderness | when not knowing is mercy
Moon run until day catch um. | Vincentian proverb (One News St Vincent) | L | warning, menace | when the lie is running out of night
All fish does bite but shark does get the blame. | Vincentian proverb (One News St Vincent) | L | ache, judgment | when you're blamed for what everyone does
What does not kill, will fatten. | Vincentian proverb (One News St Vincent) | L | defiance, rebirth | when the hard thing is making you stronger
Pot ah tell kettle e batty black. | Vincentian proverb (One News St Vincent) | L | wit, judgment | when someone criticizes what they do too
Fool ah talk, but nah fool ah listen. | Vincentian proverb (One News St Vincent) | L | wit, judgment | when you hear nonsense but take the lesson
What done gone bad ah marning can't come good ah evening. | Vincentian proverb (One News St Vincent) | L | ache, judgment | when it started wrong
Pickney who nah hear go drink hot water without sugar. | Vincentian proverb (One News St Vincent) | L | warning, wit | when a child won't listen
That the Devil will make a ladder out of your spine. | Irish curse (Irish Times) | L | menace, fury | when someone crossed you past forgiving
Six horseloads of graveyard clay upon you. | Irish curse (Irish Times) | L | menace, fury | when you want them buried in it
Weariness of heart upon you. | Irish curse (Irish Times) | L | menace, ache | when you want them to feel what they did
Long may you be astray. | Irish curse (Irish Times) | L | menace, solitude | when you want them lost
That you may never be heard of again. | Irish curse (Irish Times) | L | menace, freedom | when you're done with someone for good
That you may leave without returning. | Irish curse (Irish Times) | L | menace, freedom | when you want them out and gone
That night will befall you. | Irish curse (Irish Times) | L | menace, fury | when you're wishing them darkness
That the twelve devils take you with them. | Irish curse (Irish Times) | L | menace, wit | when one devil isn't enough
May the cat eat you and may the divil eat the cat. | Irish curse (Ireland Calling) | L | menace, wit | when you want them gone with no trace
May you find the bees but not the honey! | Irish curse (Ireland Calling) | L | menace, wit | when you wish them all the sting and none of the sweet
May you be plagued by a powerful itch and never have the nails to scratch it. | Irish curse (Ireland Calling) | L | menace, wit | when you want them to suffer slowly
May the divil take your last shilling. | Irish curse (Ireland Calling) | L | menace, wit | when someone greedy needs a lesson
May you never have a hearth to call your own. | Irish curse (Ireland Calling) | L | menace, ache | when you wish them no home
May you marry in haste and repent at leisure. | Irish curse (Ireland Calling) | L | menace, wit | when someone rushes into the wrong love
May you have a little skillet, / May you have little in it, / May you have to break it, / To find the little bit in it. | Irish curse (Ireland Calling) | L | menace, wit | when you want to curse with a smile
May those who love us love us. | Irish toast (Ireland Calling) | L | devotion, tenderness | when you're raising a glass to your people
May the devil cut the head off you and make a day's work of your neck. | Irish curse (IrishCentral) | L | menace, fury | when the anger wants to take its time
May your obituary be written in weasel's piss. | Irish curse (IrishCentral) | L | menace, wit | when they deserve no respect even after
There's no use boiling your cabbage twice. | Irish proverb (IrishCentral) | L | wit, freedom | when you keep going over the same worry
The older the fiddle the sweeter the tune. | Irish proverb (IrishCentral) | L | pride, swagger | when age is making you better
A woman planted feathers in the dunkel and thought she'd grow hens. | Irish proverb (IrishCentral) | L | wit, judgment | when someone expects the impossible
It's often that a man's mouth broke his nose. | Irish proverb (IrishCentral) | L | warning, wit | when someone's talk is about to cost them
If there was work in the bed he'd sleep on the floor. | Irish proverb (IrishCentral) | L | wit, judgment | when someone is famously lazy
You'll never plough a field by turning it over in your mind. | Irish proverb (IrishCentral) | L | pride, freedom | when you're thinking instead of doing
He didn't lick it off a stone. | Irish proverb (IrishCentral) | L | wit, judgment | when you can see where they get it from
I wouldn't call the Queen my aunt. | Irish proverb (IrishCentral) | L | swagger, freedom | when you're so content nobody could improve it
What I'm afraid to hear I had better say first myself. | Irish proverb (IrishCentral) | L | pride, defiance | when you'd rather name your flaw before they do
It's a long road there's no turn in. | Irish proverb (IrishCentral) | L | faith, tenderness | when it feels like it'll never change
An empty sack does not stand. | Irish proverb (IrishCentral) | L | judgment, wit | when the bluff is about to fall
Even black hens lay white eggs. | Irish proverb (IrishCentral) | L | wit, wonder | when looks are fooling people
The road to Heaven is well signposted, but it's badly lit at night. | Irish proverb (IrishCentral) | L | faith, ache | when you know the right way but can't see it
A lamb's bleat is often more telling than a dog's bark. | Irish proverb (IrishCentral) | L | tenderness, wit | when the quiet voice says more
No matter how many rooms you have in your house you can only sleep in the one bed. | Irish proverb (IrishCentral) | L | wit, freedom | when more stuff won't fix it
It's a lonely washing that has no man's shirt in it. | Irish proverb (IrishCentral) | L | longing, solitude | when the house feels empty of someone
Many a good tree grew on shallow ground. | Irish proverb (The Irish Road Trip) | L | pride, rebirth | when they doubt you because of where you're from
Hunger is good sauce. | Irish proverb (The Irish Road Trip) | L | hunger, wit | when wanting it makes it taste better
It takes one beetle to know another! | Irish proverb (The Irish Road Trip) | L | wit, judgment | when it takes one to know one
An old dog for a hard road. | Irish proverb (The Irish Road Trip) | L | pride, swagger | when experience is what's needed
A friend's eye is a good mirror. | Irish proverb (The Irish Road Trip) | L | tenderness, judgment | when you need an honest friend
No morning's sun lasts all day. | Irish proverb (The Irish Road Trip) | L | ache, faith | when good or bad, it will change
The truth never choked a man. | Irish proverb (The Irish Road Trip) | L | defiance, pride | when you're scared to say what's real
Complain that you have no shoes until you meet a man who has no feet. | Irish proverb (The Irish Road Trip) | L | judgment, tenderness | when perspective is needed
Wilful waste makes woeful want. | Irish proverb (The Irish Road Trip) | L | warning, wit | when someone is throwing it all away
Time and patience brings a snail to Cork. | Irish proverb (The Irish Road Trip) | L | faith, pride | when slow is still getting there
A silent mouth is sweet to hear! | Irish proverb (The Irish Road Trip) | L | wit, judgment | when you wish they'd stop talking
Never buy through your ears but through your eyes. | Irish proverb (The Irish Road Trip) | L | warning, wit | when you're hearing too much and seeing too little
The slow horse reaches the mill. | Irish proverb (The Irish Road Trip) | L | faith, pride | when you're behind but still going
Treachery returns to the traitor. | Irish proverb (The Irish Road Trip) | L | menace, faith | when someone betrayed you
A good run is better than a bad stand. | Irish proverb (The Irish Road Trip) | L | freedom, wit | when leaving is the smart move
What's rare is wonderful. | Irish proverb (The Irish Road Trip) | L | wonder, pride | when you're the rare one
It's better to wear out than to rust out. | Irish proverb (The Irish Road Trip) | L | pride, defiance | when you'd rather burn than wait
A little help is better than a lot of pity. | Irish proverb (The Irish Road Trip) | L | judgment, tenderness | when sympathy isn't enough
You'll never get dry by standing in the rain. | Irish proverb (The Irish Road Trip) | L | freedom, warning | when you need to leave what's soaking you
Time is a good storyteller. | Irish proverb (The Irish Road Trip) | L | faith, menace | when the truth will come out in time
A wild goose never reared a tame gosling. | Irish proverb (The Irish Road Trip) | L | wit, pride | when the child is as wild as the parent
It's not a delay to stop and sharpen the scythe. | Irish proverb (The Irish Road Trip) | L | tenderness, faith | when you need to rest and prepare
Better quarrels than loneliness. | Irish proverb (The Irish Road Trip) | L | longing, solitude | when even fighting beats being alone
Eaten bread is soon forgotten. | Irish proverb (The Irish Road Trip) | L | ache, judgment | when they forgot what you gave
Seven is a lie (eight is not the truth). | Yiddish proverb (Wikiquote) | L | wit, judgment | when the story keeps growing
A wise man hears one word and understands two. | Yiddish proverb (Wikiquote) | L | wit, pride | when you caught what they didn't say
A tree doesn't fall with one blow. | Yiddish proverb (Wikiquote) | L | faith, defiance | when one try didn't do it
Don't pour oil on fire. | Yiddish proverb (Wikiquote) | L | warning, wit | when you're about to make it worse
Sometimes the cure is worse than the disease. | Yiddish proverb (Wikiquote) | L | warning, ache | when the fix hurts more than the problem
If a stone stays in one place, it becomes overgrown with grass. | Yiddish proverb (Wikiquote) | L | freedom, warning | when you've stayed still too long
When one lives, one experiences. | Yiddish proverb (Wikiquote) | L | wonder, faith | when life surprises you
Be wary in front of a billy goat, in back of a horse, or on any side of a fool. | Yiddish proverb (Wikiquote) | L | wit, warning | when there's a fool nearby
You can't make a shtreimel from a pig's tail. | Yiddish proverb (Wikiquote) | L | wit, judgment | when no polish will fix what it is
Man plans and God laughs. | Yiddish proverb (Wikiquote) | L | faith, wit | when your plans just fell apart
Two mountains can't come together, but two people can. | Yiddish proverb (Wikiquote) | L | tenderness, longing | when you're hoping to meet again
Even silence speaks. | Yiddish proverb (Wikiquote) | L | ache, wonder | when their silence said everything
Still water digs deep. | Yiddish proverb (Wikiquote) | L | menace, wonder | when the quiet one runs deep
May a child be named after you soon. | Yiddish curse (Unpacked) | L | menace, wit | when you want to curse politely
May you lie in the ground and bake bagels. | Yiddish curse (Unpacked) | L | menace, wit | when you want them gone and busy
May you make a fortune and afford your medical bills. | Yiddish curse (Unpacked) | L | menace, wit | when the blessing is the curse
I should outlive him long enough to bury him. | Yiddish curse (Unpacked) | L | menace, swagger | when you plan to outlast them
May you be so rich your widow's new husband will never have to work another day. | Yiddish curse (Aish) | L | menace, wit | when the curse hides inside a blessing
You should be turned into a blintze, and a cat should eat you. | Yiddish curse (Aish) | L | menace, wit | when you want them gone with a laugh
May your wife eat matzah in bed and may you roll in the crumbs. | Yiddish curse (Aish) | L | wit, menace | when you want them irritated for life
May the lice in your shirt marry the bedbugs in your mattress, and may their offspring set up residence in your underwear. | Yiddish curse (Aish) | L | menace, wit | when you want to curse with flair
May you be reincarnated as a lamp: hang by day, burn by night, and be snuffed out in the morning. | Yiddish curse (Aish) | L | menace, wit | when the curse should be clever
Go to hell and bake bagels! | Yiddish curse (Aish) | L | menace, wit | when you're telling someone to get lost
Stay healthy because you can kill yourself later. | Yiddish saying (Aish) | L | wit, tenderness | when the worry is too much
May all your teeth fall out but one, and may that one give you a toothache. | Yiddish curse (Aish) | L | menace, wit | when you want lasting suffering
A black year. | Yiddish curse (Kveller) | L | menace, fury | when you're done wishing them well
May a wheel run over your skull. | Yiddish curse (Kveller) | L | menace, fury | when anger wants to be loud
You're a long time deid. | Scottish saying (FamilySearch) | L | freedom, wonder | when you need permission to enjoy life
Yer aff yer heid! | Scottish saying (FamilySearch) | L | wit, judgment | when someone has lost their mind
Haud yer weesht! | Scottish saying (FamilySearch) | L | wit, menace | when someone needs to be quiet
Guid gear comes in sma' bulk. | Scottish saying (FamilySearch) | L | pride, swagger | when they underestimate the small one
Lang may yer lum reek! | Scottish saying (FamilySearch) | L | tenderness, faith | when you wish someone a long warm life
Whit's fur ye'll no go past ye. | Scottish saying (FamilySearch) | L | faith, freedom | when you're worried you'll miss what's yours
Dinnae marry fur money! | Scottish saying (FamilySearch) | L | wit, judgment | when money is tempting someone into love
Keep the heid! | Scottish saying (FamilySearch) | L | tenderness, pride | when someone needs to stay calm
Gie it laldy. | Scottish saying (FamilySearch) | L | swagger, freedom | when it's time to go all out
Up tae high doh. | Scottish saying (The Scotsman) | L | fury, wit | when someone is wound all the way up
Pin yer lugs back. | Scottish saying (The Scotsman) | L | menace, wit | when they need to really listen
Yer bum's oot the windae. | Scottish saying (The Scotsman) | L | wit, judgment | when someone is talking nonsense
Is the cat deid? | Scottish saying (The Scotsman) | L | wit, swagger | when someone's trousers are too short
Fine words butter no parsnips. | Yorkshire saying (Yorkshire Evening Post) | L | judgment, wit | when sweet talk isn't enough
Who's she? The cat's mother? | Yorkshire saying (Yorkshire Evening Post) | L | wit, judgment | when someone calls you "she" in front of you
If you had a brain you'd be dangerous. | Yorkshire saying (Yorkshire Evening Post) | L | wit, judgment | when someone is being daft
Were you born in a barn? | Yorkshire saying (Yorkshire Evening Post) | L | wit, judgment | when someone left the door open
There are none so deaf as those who will not hear. | Quebec saying (Our Languages blog) | L | judgment, ache | when someone refuses to listen
She doesn't have both feet in the same clog. | Quebec saying (Our Languages blog) | L | pride, swagger | when a woman is resourceful
It's better for them to be together than to spoil things for two other people. | Quebec saying (Our Languages blog) | L | wit, judgment | when two awful people found each other
Does a sick person want to be well? | Quebec saying (Our Languages blog) | L | wit, hunger | when the answer is obviously yes
The dead are dead only when people stop talking about them. | Quebec saying (Our Languages blog) | L | grief, devotion | when you're keeping someone alive by remembering
Sweet mouth buys horses on credit. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | wit, warning | when charm is writing checks it can't cash
When you see your friend's beard on fire, sprinkle yours. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | warning, wit | when trouble is close to you
Accidents don't threaten like rain. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | warning, ache | when it hit with no warning
The shoe alone knows if the socks have holes. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | solitude, ache | when only you know what's really going on
Only the knife knows what is in the inside of the pumpkin. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | wonder, solitude | when you can't know someone's insides
Trouble made the monkey eat pepper. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | ache, defiance | when hard times made you do what you had to
If the frog tells you that the crocodile has sore eyes believe him. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | wit, warning | when the one closest knows best
One finger can't catch fleas. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | tenderness, faith | when you can't do it alone
A penny will buy trouble which pounds cannot buy. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | warning, ache | when a small mistake costs big
If lizards were eatable they would not be so common about. | Caribbean Creole proverb, trans. Otto Massiah (Caribbean History Archives) | L | wit, judgment | when something is everywhere for a reason
Bless your heart. | Southern saying (AOL) | L | wit, tenderness | when you mean it kindly, or not kindly at all
She was madder than a wet hen. | Southern saying (AOL) | L | fury, wit | when someone is furious
I don't have a dog in this fight. | Southern saying (AOL) | L | freedom, wit | when it's not your business
Happy as a pig in mud. | Southern saying (AOL) | L | swagger, freedom | when you're perfectly content
No bigger than a minnow in a fishing pond. | Southern saying (AOL) | L | wit, judgment | when it turned out tiny
You can't make a silk purse out of a sow's ear. | Southern saying (AOL) | L | judgment, wit | when nothing will dress it up
It'll make you wanna slap your mama. | Southern saying (AOL) | L | hunger, swagger | when the food is that good
Too big for his britches. | Southern saying (AOL) | L | judgment, wit | when someone thinks too much of himself
She's got gumption. | Southern saying (AOL) | L | pride, defiance | when a woman has nerve
A rooster one day and a feather duster the next. | Southern saying (AOL) | L | warning, wit | when the top is slippery
Quit being ugly. | Southern saying (AOL) | L | judgment, menace | when someone is acting mean
He thinks the sun comes up just to hear him crow. | Southern saying (AOL) | L | wit, judgment | when someone is full of himself
Livin' in high cotton. | Southern saying (AOL) | L | swagger, pride | when you're living well
The porch light's on but no one's home. | Southern saying (AOL) | L | wit, judgment | when someone isn't all there
He ain't got the sense God gave a goose. | Southern saying (AOL) | L | wit, judgment | when someone has no common sense
Pretty is as pretty does. | Southern saying (AOL) | L | judgment, pride | when looks are covering bad behavior
Can't never could. | Southern saying (AOL) | L | defiance, pride | when someone talks themselves out of it
It'll all come out in the wash. | Southern saying (AOL) | L | faith, tenderness | when it's a mess right now
This ain't my first rodeo. | Southern saying (AOL) | L | swagger, pride | when they think you're new to this
That dog won't hunt. | Southern saying (AOL) | L | judgment, wit | when the excuse doesn't work
I want to hug your neck. | Southern saying (AOL) | L | tenderness, longing | when you've missed someone
Don't mistake endurance for hospitality. | Southern grandma saying (Yahoo) | L | wit, judgment | when someone has stayed too long
If it had been a snake, it would have bitten you. | Southern grandma saying (Yahoo) | L | wit, tenderness | when it was right in front of you
If you lie down with dogs, you'll get up with fleas. | Southern grandma saying (Yahoo) | L | warning, judgment | when the company you keep is rubbing off
A trouble shared is a trouble halved. | Southern grandma saying (Yahoo) | L | tenderness, faith | when someone is carrying it alone
You're a day late and a dollar short. | Southern grandma saying (Yahoo) | L | wit, judgment | when someone came too late with too little
Don't take any wooden nickels. | Southern grandma saying (Yahoo) | L | warning, tenderness | when you send someone off into the world
Sweatin' like a sinner in church. | Southern saying (Life on Summerhill) | L | wit, menace | when someone is nervous and guilty
Rode hard and put up wet. | Southern saying (Life on Summerhill) | L | ache, wit | when you're worn all the way out
Busier than a one-legged man in a butt-kicking contest. | Southern saying (Life on Summerhill) | L | wit, swagger | when you're swamped
Good Lord willing and the creek don't rise. | Southern saying (Life on Summerhill) | L | faith, tenderness | when you're promising if nothing stops you
Ugly as homemade sin. | Southern saying (Life on Summerhill) | L | wit, judgment | when something is truly ugly
Can't carry a tune in a bucket. | Southern saying (Life on Summerhill) | L | wit, judgment | when someone can't sing
He doesn't know where his behind hangs. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | wit, judgment | when someone is too proud to know himself
He knows where the shoe pinches. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | ache, tenderness | when someone has lived the hurt
He furnished the stick to break his own head. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | judgment, wit | when someone set up their own downfall
He has found a mare's nest, and is laughing at the eggs. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | wit, judgment | when someone is thrilled about nothing
He had hardly gotten warm in the nest before he had to go. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | ache, longing | when the good thing ended too soon
He looks like a motherless colt with his lip hanging. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | ache, tenderness | when someone looks lost and sad
Help to salt, help to sorrow. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | warning, ache | when spilled salt brings bad luck
He's got a head and so has a pin. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | wit, judgment | when someone has nothing up there
He was born tired. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | wit, judgment | when someone is famously lazy
He would skin a louse for his hide and tallow. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | wit, judgment | when someone is impossibly stingy
Hew to the line, let the chips fall where they will. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | defiance, pride | when you're doing right no matter what
His father will never be dead as long as he lives. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | tenderness, grief | when a child carries a parent's face
He is eating his white bread now. | Virginia folk saying (B.W. Green, via Blind Pig and the Acorn) | L | warning, wit | when someone's easy days won't last
His cheese fell off his cracker. | Appalachian saying (Blind Pig and the Acorn reader) | L | wit, judgment | when someone has lost it
He could stop on a dime and give you nine cents change! | Appalachian saying (Blind Pig and the Acorn reader) | L | swagger, wit | when someone is precise and sharp
She must of been vaccinated with a victrola needle. | Appalachian saying (Blind Pig and the Acorn reader) | L | wit, judgment | when someone never stops talking
They got their nose turned so high if it rained they'd drown. | Appalachian saying (Blind Pig and the Acorn reader) | L | wit, judgment | when someone is stuck up
I was born at night, but it wasn't last night! | Appalachian saying (Blind Pig and the Acorn reader) | L | swagger, defiance | when someone thinks you're naive
I'd know that old hide in a tan yard. | Appalachian saying (Blind Pig and the Acorn reader) | L | tenderness, wit | when you'd know them anywhere
I wouldn't trust him in the outhouse with a muzzle on. | Appalachian saying (Blind Pig and the Acorn reader) | L | judgment, warning | when someone can't be trusted at all
She looks like she was weaned on a pickle. | Appalachian saying (Blind Pig and the Acorn reader) | L | wit, judgment | when someone is sour
Her wood is wet. | Appalachian saying (Blind Pig and the Acorn reader) | L | wit, judgment | when someone can't get fired up
No bird ever flew so high he didn't have to land sometime. | Appalachian saying (Blind Pig and the Acorn reader) | L | warning, menace | when someone is acting high and mighty
That's so good it's sinful. | Appalachian saying (Blind Pig and the Acorn reader) | L | hunger, swagger | when something is too good
I'm not the one or the two. | Black saying (Defender Network) | L | swagger, defiance | when they mistake you for someone they can try
If you get your han' in a debil mout' tek it out. | Jamaican proverb (National Library of Jamaica) | L | warning, wit | when you're caught in danger
No wait till drum beat before you grine you axe. | Jamaican proverb (National Library of Jamaica) | L | warning, pride | when you need to get ready early
You 'fraid fe yeye, you neber nyam head. | Jamaican proverb (National Library of Jamaica) | L | defiance, hunger | when fear is keeping you from the good part
Cowad man kip soun' bone. | Jamaican proverb (National Library of Jamaica) | L | warning, wit | when caution is the smart move
Dawg no hol ef im ha bone. | Jamaican proverb (National Library of Jamaica) | L | wit, judgment | when someone content stops complaining
When chubble tek yu, pikney shut fit yu. | Jamaican proverb (National Library of Jamaica) | L | ache, grief | when hard times are humbling you
Yu cyaan ketch Quaku, yu ketch im shut. | Jamaican proverb (National Library of Jamaica) | L | menace, wit | when they can't reach the person so they go after what's theirs
Mischiff kum by de poun' an' go by de ownse. | Jamaican proverb (National Library of Jamaica) | L | ache, warning | when trouble came fast and is leaving slow
Poun' ah fret cyaan pay ownse ah dett. | Jamaican proverb (National Library of Jamaica) | L | freedom, wit | when worry isn't fixing anything
Monkey know which tree to climb. | Trinidadian saying (Matador Network) | L | judgment, warning | when someone always picks the soft target
Hog say bathe in the first water. | Vincentian proverb (One News St Vincent) | L | hunger, swagger | when you need to move first
If crab nah walk, e nar geh fat. | Vincentian proverb (One News St Vincent) | L | hunger, freedom | when you have to go out and find it
Parsons say christen yo pickney first. | Vincentian proverb (One News St Vincent) | L | devotion, tenderness | when your own come first
Guinea pig nar bring ram goat. | Vincentian proverb (One News St Vincent) | L | wit, judgment | when the child is just like the parent
The wasteful will always want. | Vincentian proverb (One News St Vincent) | L | warning, judgment | when someone keeps throwing it away
Goat say him hab wool; sheep say him hab har. | Bahamian proverb (Wikiquote) | L | wit, judgment | when someone is bragging about what they don't have
Man can't whistle and smoke one time. | Bahamian proverb (Wikiquote) | L | wit, tenderness | when you're trying to do two things at once
Yer play with puppy, him lick you mouth. | Bahamian proverb (Wikiquote) | L | warning, wit | when you got too familiar and they took liberties
De rope you pulling, no de rope i cutting. | Bahamian proverb (Wikiquote) | L | defiance, judgment | when they're blaming you for their own doing
Fool talk much, wise men talk less. | Bahamian proverb (Wikiquote) | L | wit, judgment | when silence is smarter
Hog know where to rub he skin. | Bahamian proverb (Wikiquote) | L | wit, freedom | when you know your own needs
Baby who ah cry ah house, and ah door, ah di same ting. | Guyanese proverb (Brown Girl Magazine) | L | tenderness, devotion | when you care for every child as your own
If yuh gah balls nah laugh gody man. | Guyanese proverb (Brown Girl Magazine) | L | warning, wit | when someone mocks a trouble that could come for them
Better to bend than to break. | Irish proverb (The Irish Road Trip) | L | tenderness, rebirth | when giving a little will save you
There's no hearth like your own hearth. | Irish proverb (The Irish Road Trip) | L | tenderness, longing | when you're longing for home
You never miss the water till the well has run dry. | Irish proverb (The Irish Road Trip) | L | grief, longing | when you realize what you lost
The day will come when the cow will have use for her tail. | Irish proverb (The Irish Road Trip) | L | faith, menace | when what they mocked will be needed
For every mile of road there are two miles of ditches. | Irish proverb (IrishCentral) | L | wit, judgment | when there's another side to the story
As the old cock crows the young cock learns. | Irish proverb (IrishCentral) | L | warning, tenderness | when children are watching
No need to fear the ill wind when your haystacks are tied down. | Irish proverb (IrishCentral) | L | pride, faith | when you've prepared and can rest
You'll arrive back with one arm as long as the other. | Irish proverb (IrishCentral) | L | wit, ache | when the errand will come to nothing
Telephone, telegraph, tell a woman. | Irish proverb (IrishCentral) | L | wit, warning | when news is about to travel
It's as easy to catch a cold in a King's castle as in a shepherd's hut. | Irish proverb (IrishCentral) | L | wit, judgment | when money can't protect them
It is the place below that is meant for you, you devil. | Irish curse (Irish Times) | L | menace, fury | when someone is truly wicked
More than you can shake a stick at. | Southern grandma saying (Yahoo) | L | swagger, wit | when there's plenty
Too many cooks spoil the gravy. | Southern grandma saying (Yahoo) | L | wit, judgment | when too many people are involved
The poem is an altar. This altar, traditionally, is the place a human being makes exchanges with the divine realms: the dead, the upper worlds, the lower worlds. | Li-Young Lee, in Tricycle | D | devotion, wonder, faith
There is an inner room in me, and I think my mother either helped me build that room, or I inherited it from her. | Li-Young Lee, in Tricycle | D | solitude, tenderness
I never knew if I was trying to win my mother's heart or God's when I wrote poems. | Li-Young Lee, in Tricycle | D | devotion, longing
You know, I think I was kidnapped by poetry. | Li-Young Lee, on Tricycle's podcast | D | surrender, wonder
So by the end of our lives, we're able to read the meaning of our lives, but there's no life left. | Li-Young Lee, on Tricycle's podcast | D | grief, ache
When we make verbal meaning, we use the dying breath. | Li-Young Lee, with Tina Chang, poets.org | D | ache, wonder
As we die, the meaning of our life gets disclosed. | Li-Young Lee, with Tina Chang, poets.org | D | grief, wonder
I think poetry is the mind of God. | Li-Young Lee, in the Los Angeles Review of Books | D | wonder, faith
But I'm this mortal, temporal human being bound in a body. How is it I'm surrounded by all these things that I recognize as infinite and eternal? | Li-Young Lee, in the Los Angeles Review of Books | D | wonder, ache
I just wanted to go to a deeper understanding, a deeper music, deeper arguments with God, deeper encounters with God. | Li-Young Lee, in Poets & Writers | D | hunger, devotion
We use the voice to make the silence more present. | Li-Young Lee, in The Sun | D | solitude, wonder
I feel that God is a mystery, but it's the only subject for me, because I sense that God is our deepest identity. | Li-Young Lee, in The Sun | D | faith, devotion
I'm just trying to pay attention to the heart that's afraid, that's jubilant, sad, happy, clapping, singing, grieving. It seems to me that it's all the same heart. | Li-Young Lee, in Rattle | D | tenderness, ache
All that's left for me is to break the oil over his feet. All that's left are love songs to God. | Li-Young Lee, at The Rabbit Room | D | devotion, surrender
Everything is saturated with God. | Li-Young Lee, in Image | D | wonder, faith
My whole life will be a question. I will be a question mark. | Li-Young Lee, in Image | D | wonder, surrender
The deepest possible silence is the silence of God. | Li-Young Lee, in The Writer's Chronicle | D | solitude, faith
The thing that obsesses me is always beyond language. Language is almost an inconvenience. | Li-Young Lee, in The Writer's Chronicle | D | longing, hunger
As creativity, desire is redeemed. As consumption, desire is debased. | Li-Young Lee, in World Literature Today | D | hunger, judgment
We are the lamp that we see by. | Li-Young Lee, in The Missouri Review | D | wonder, pride
When he died he took part of me with him, and part of me lives there among the dead. | Li-Young Lee, in The Missouri Review | D | grief, longing
I feel eternally that I am a guest and a stranger. | Li-Young Lee, in The Missouri Review | D | solitude, longing
I want to write with a daemon hand and a Christ-like heart. | Li-Young Lee, in Electric Literature | D | hunger, devotion
All of my poems are a dialogue between lover and beloved. | Li-Young Lee, in Electric Literature | D | devotion, tenderness
Before you fall in love, before you find somebody who loves you, you're isolated, and terrified, and lonely. | Li-Young Lee, at Literary Arts, Portland | D | solitude, longing
Sometimes I feel my whole life has been distracted by contemplating eternity, death, and God. | Li-Young Lee, in Sixtysix | D | wonder, wit
Poetry is language in extremis. | Li-Young Lee, in Sixtysix | D | ache, hunger
There's something backward about me: I assume the spirit; I question the material. | Li-Young Lee, in Books & Culture | D | faith, wit
The body is the ultimate witness to love. | Ocean Vuong, on On Being | D | devotion, tenderness
But I think the future is actually in your mouth. | Ocean Vuong, on On Being | D | freedom, wonder
It's the wound that I am told will never heal. | Ocean Vuong, on Fresh Air | D | grief
You know, in a way, language is a wheel. It comes back to us. | Ocean Vuong, on Fresh Air | D | wonder
She left me her thinking, and I find myself thinking the way she did. | Ocean Vuong, on Fresh Air | D | grief, tenderness
There's a fountain in us, and it's always moving, and the work just captures it in time. | Ocean Vuong, on Fresh Air | D | wonder, freedom
Beauty becomes a medicinal response to the ugliness, and it doesn't erase the ugliness at all. | Ocean Vuong, on Wild Card | D | ache, rebirth
The body becomes the record of memory. | Ocean Vuong, in Poets & Writers | D | ache, grief
If you keep enriching a plot of soil, even when you move away, something will grow. | Ocean Vuong, in Poets & Writers | D | faith, tenderness
The way you touch someone, the pressure of the hand on the skin, that's language. | Ocean Vuong, in the Los Angeles Review of Books | D | tenderness, devotion
For the Vietnamese, a lot of love is articulated through service. | Ocean Vuong, in the Los Angeles Review of Books | D | devotion, tenderness
The line between desire and elimination, to me, can be so small. | Ocean Vuong, in The Paris Review | D | hunger, menace
But these bodies do know joy, and they know it by acknowledging and honoring the tribulations they outlived. | Ocean Vuong, in The Paris Review | D | rebirth, pride
My writing is my Buddhist practice, my Buddhist practice is my life, and my life is my art. | Ocean Vuong, in The White Review | D | devotion, faith
I think that's very true to how we live: sometimes the feeling is much more than the world can support. | Ocean Vuong, in The White Review | D | ache, longing
But death needs no vehicle. It is itself. | Ocean Vuong, on Tricycle's podcast | D | grief, solitude
To me, to get close to the terror is to get close to the human, and that's the job. | Ocean Vuong, on Tricycle's podcast | D | defiance, tenderness
This is a country filled with ghosts. | Ocean Vuong, on Tricycle's podcast | D | grief, menace
The body in the present has always a chance at redemption. | Ocean Vuong, on Tricycle's podcast | D | rebirth, faith
We are the archive. We are the library. | Ocean Vuong, on Tricycle's podcast | D | pride, wonder
When I see a rose, it is my mother at her most powerful. | Ocean Vuong, in the Marginalia Review | D | devotion, grief
She worshiped at the altar of language. | Ocean Vuong, on Emily Dickinson, in the Marginalia Review | D | devotion, faith
Her death launched me deeper into the world. | Ocean Vuong, on Writers & Company | D | grief, rebirth
Nobody survives by accident. Survival is a creative act. | Ocean Vuong, on Writers & Company | D | pride, defiance
The challenge is, can you look at the world long enough to worship the potential of it? | Ocean Vuong, on NPR | D | wonder, devotion
To be a mammal is to be born and to lose your mother. | Ocean Vuong, on Audible's blog | D | grief
I think ultimately that's what reading is too: being very still while another world moves inside you. | Ocean Vuong, on Audible's blog | D | solitude, wonder
The danger is that we go through our whole life talking, but never finding out who we are to one another. | Ocean Vuong, in The Creative Independent | D | longing, warning
There is liberty in speaking, even if no one is going to hear it. | Ocean Vuong, in The Creative Independent | D | freedom, solitude
Speech is like a spell. | Ocean Vuong, in The Adroit Journal | D | wonder, warning
To be lost, then, is never to be wrong—but simply more. | Ocean Vuong, in Electric Literature | D | freedom, rebirth
Survival is not a destination but a continual growth. | Ocean Vuong, at the Poetry Foundation | D | rebirth, pride
`;
const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
const hid=s=>{let h=5381;for(const c of norm(s))h=((h<<5)+h+c.codePointAt(0))>>>0;return 's'+h.toString(36)};
window.PHRASES=RAW.split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith('//')).map(l=>{const [p,by,s,t,w]=l.split(' | ').map(x=>(x||'').trim());
  return{id:hid(p),p,by:by||'',s:s==='D'?'deep':'living',t:(t||'').split(',').map(x=>x.trim()).filter(Boolean),w:w||''}});
window.PHRASE_ID=hid;
})();
