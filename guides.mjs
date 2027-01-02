import design from './spyder-design.cjs';

// Use the same starting prices as the website planner, excluding recurring costs.
function price(size, launch = false) {
  const services = launch ? [design.extras[2]] : [];
  return design.priceDesign({size, services, blocks:[], domain:{}}, n => '£' + n).amount;
}

export const categories = ['Home tech', 'Everyday skills', 'Small business'];
export const guides = [
  {
    slug:'slow-laptop', icon:'slow', colour:'sky', category:0, help:'laptop',
    request:'Could you help me speed up my laptop?',
    title:'Why is my laptop so slow?', label:'Slow laptop?', hint:'Find what slows it down.',
    keywords:'computer pc windows freezing mac speed start boot browser apps tabs',
    intro:'Compare a fresh start with your usual mix of apps. You can narrow down the cause without installing anything.',
    demo:'How many tabs are open?',
    choices:[
      ['Lots of tabs','Several websites can keep working in the background, even when you can only see one.'],
      ['One tab','Try just the page you need. If it feels quicker, reopen the others one at a time.']
    ],
    steps:[
      ['Save your work','Save documents and finish any forms. Bookmark pages you want to come back to, then close the apps and tabs you no longer need.'],
      ['Start with one task','Choose Restart from the power menu. Wait for the desktop to settle, then open just the app or page you want to use.'],
      ['Compare as you go','Open your usual apps one by one. If only websites feel slow, try a different device on the same Wi-Fi before blaming the laptop.']
    ],
    tip:'Still slow with one app? Note whether the delay starts before you sign in or after you open the app. That detail helps narrow down the next check.',
    related:'patchy-wifi', source:['Microsoft’s Windows performance tips','https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows']
  },
  {
    slug:'patchy-wifi', icon:'signal', colour:'mint', category:0, help:'wifi',
    request:'Could you help me improve my Wi-Fi upstairs?',
    title:'How can I improve Wi-Fi upstairs?', label:'Patchy Wi-Fi?', hint:'Find the weak spot at home.',
    keywords:'wifi wi-fi internet broadband router signal slow connection upstairs downstairs drops buffering',
    intro:'Try the same device in two rooms. It’s a quick way to tell whether distance from the router makes a difference.',
    demo:'Try moving the router',
    steps:[
      ['Start beside the router','Connect a laptop or tablet to your home Wi-Fi. Play a video for a minute and notice whether it stops to load.'],
      ['Try the problem room','Take the same device upstairs or into the room with poor reception. Try a fresh part of the video so it has to load again.'],
      ['Change one thing','If it only struggles further away, try the router on an open shelf, away from thick walls and metal objects. Keep cables clear of walkways. Repeat the test in both rooms.']
    ],
    tip:'If both rooms are slow, try another device beside the router. If that struggles too, check your broadband provider’s service status before buying extra equipment.',
    related:'video-calls', source:['BT’s advice on router placement','https://www.bt.com/help/broadband/fix-a-problem/broadband-and-wi-fi/help-with-wi-fi-problems']
  },
  {
    slug:'printer-offline', icon:'print', colour:'peach', category:0, help:'printer',
    request:'Could you help me get my printer back online?',
    title:'Why does my printer say offline?', label:'Printer offline?', hint:'Check where the page is going.',
    keywords:'offline printing ink paper jam queue wireless usb print pdf',
    intro:'Check the printer, its connection and the printer name on your screen before sending another copy.',
    demo:'Pick a print destination',
    choices:[
      ['Save as PDF','This saves a file. No paper will come out, even if your printer is ready.'],
      ['Home printer','This sends the page to the selected printer. On your own device, look for its make or model.']
    ],
    steps:[
      ['Look at the printer','Wake it with its power button. Check the display for a paper jam, an open cover or an empty tray. Follow its instructions first.'],
      ['Check how it connects','For a cable, check both ends are firmly connected. For Wi-Fi, compare the network name on the printer with the one on your device. A guest network may keep them apart.'],
      ['Try one page','Open the print window and check the destination matches the printer on your desk. Look for waiting jobs before sending a single test page.']
    ],
    tip:'Still offline? Write down the model and any error message. Avoid repeatedly pressing Print, as queued copies could all come out when it reconnects.',
    related:'patchy-wifi', source:['Microsoft’s offline printer checks','https://support.microsoft.com/en-us/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows']
  },
  {
    slug:'bigger-text', icon:'text', colour:'lilac', category:1,
    request:'Could you help me make the text bigger?',
    title:'How do I make text bigger?', label:'Text too small?', hint:'Try a more comfortable size.',
    keywords:'eyesight phone android iphone ipad tablet screen reading accessibility font size zoom windows older bigger increase large larger',
    intro:'Try a few sizes here first. Then use the instructions for your own phone, tablet or Windows computer.',
    demo:'Try a larger size',
    steps:[
      ['iPhone or iPad','Open Settings, then Display &amp; Brightness, then Text Size. Move the slider to the right. For larger options, look under Accessibility, Display &amp; Text Size, then Larger Text.'],
      ['Android phone or tablet','Open Settings and search for “Font size”. Open the result and move the slider to the right. The menu name varies by device.'],
      ['Windows 11','Open Start, then Settings, Accessibility and Text size. Move the slider and check the sample. Choose Apply when you’re happy with it.']
    ],
    tip:'Try reading a familiar message afterwards. If the words feel too large, return to the same slider and go back one step. Some apps have separate text settings.',
    related:'helping-a-relative', sources:[
      ['Apple','https://support.apple.com/en-gb/102453'],
      ['Android','https://support.google.com/accessibility/android/answer/11183305?hl=en-GB'],
      ['Windows','https://support.microsoft.com/en-us/windows/experience/change-the-size-of-text-in-windows']
    ]
  },
  {
    slug:'video-calls', icon:'call', colour:'peach', category:1,
    request:'Could you help me get the sound working on a video call?',
    title:'Why can’t they hear me on a video call?', label:'No sound on a call?', hint:'Practise using the microphone.',
    keywords:'microphone mute camera sound speaker video call meet zoom teams family audio hear',
    intro:'Your microphone sends your voice. Your speakers play the other person’s voice. Start by checking which way the sound is missing.',
    demo:'Practise the mute button',
    choices:[
      ['Muted','A line through the microphone usually means your voice is muted. You can still hear the other person.'],
      ['Unmuted','With the line gone, your microphone can send sound. This example never uses your real microphone.']
    ],
    steps:[
      ['Find the call controls','Tap the screen or move the mouse to show the buttons. Look for the microphone. If it has a line through it, press it once to unmute.'],
      ['Check the selected device','In the call’s audio settings, say a few words and look for a moving microphone level. If there’s no movement, check whether a headset or another microphone is selected.'],
      ['Test the other direction','If you can’t hear them, check your speaker volume and the selected audio output. Sound may be going to Bluetooth headphones in another room.']
    ],
    tip:'If words break up or the picture freezes, try turning off video briefly. Better sound with video off can be a clue to check your connection.',
    related:'patchy-wifi', source:['Google Meet’s audio and video checks','https://support.google.com/meet/answer/10409699?hl=en-GB']
  },
  {
    slug:'helping-a-relative', icon:'together', colour:'sky', category:1,
    request:'Could you help a relative get more comfortable with tech?',
    title:'How can I help an older relative with tech?', label:'Helping a relative?', hint:'Make a simple reminder card.',
    keywords:'older people seniors elderly parents family fife computer help patient beginners notes practice reminders',
    intro:'Pick one thing they want to do on their own. Give them the device and time to practise, with a short reminder they can keep.',
    demo:'Choose a reminder card',
    choices:[
      ['Video call','Practise together on a familiar call. Let them try muting and unmuting while you wait.'],
      ['Printing','Write their printer’s name beside the steps on the printed page. Leave it by the printer.']
    ],
    steps:[
      ['Start with their goal','Ask what they’d like to do today. “Hear everyone on the family call” is easier to practise than learning an entire app.'],
      ['Let them do the tapping','Sit beside them and give one instruction at a time. Ask what they see, then use the exact words and symbols on their screen.'],
      ['Make a reminder together','Write three short prompts in their words, in large print. Have them try once using only the card. Leave out passwords and private details.']
    ],
    tip:'If you’d like help in Fife, tell me the town, the device and one task you’d like to practise. I can check whether a call or a home visit would suit you.',
    related:'bigger-text'
  },
  {
    slug:'website-cost-fife', icon:'web', colour:'peach', category:2, help:'web',
    request:'Could you help me work out what a website would cost?',
    title:'How much does a website cost in Fife?', label:'Website costs?', hint:'Compare a few starting prices.',
    keywords:'business website web design pricing cost price fife uk estimate quote hosting launch',
    intro:'Compare AJ’s starting prices for a small business site. The right size depends on what customers need to find.',
    demo:'Compare example sites',
    choices:[
      ['1 page','Website files only. With launch help, the example starts at '+price(0,true)+'.',price(0)],
      ['2–3 pages','A home page and a separate page for your work. Connection and launch are included.',price(1)],
      ['4–5 pages','Room for separate services, examples and contact details. Connection and launch are included.',price(2)]
    ],
    steps:[
      ['Sketch the main journey','Imagine someone on a phone. Can they see what you offer, where you work and how to contact you on one page? If so, start there.'],
      ['Decide what needs its own page','A joiner might want separate pages for kitchens and fitted wardrobes. A café might just need a menu, hours and directions together.'],
      ['Check the ongoing costs','Ask for a breakdown of the build, launch, domain renewal, hosting and email. Check which charges repeat and when they’re due.']
    ],
    tip:'These examples assume you supply the words and images. Domain registration, hosting fees and optional extras such as a gallery are separate.',
    related:'choosing-a-domain', action:['Try the website planner','/spyder-web']
  },
  {
    slug:'business-email', icon:'mail', colour:'mint', category:2, help:'email',
    request:'Could you help me choose a business email setup?',
    title:'Do I need a business email address?', label:'Business email?', hint:'See where replies come from.',
    keywords:'professional business email mailbox forwarding domain dns address send reply inbox',
    intro:'An address using your business name can be easier to recognise. The key question is which address customers should see when you reply.',
    demo:'Compare two ways to reply',
    choices:[
      ['Forwarding','Mail arrives in your usual inbox. Forwarding alone leaves replies coming from your usual address.'],
      ['Mailbox','Send and receive using your business address. A mailbox provider may charge a recurring fee.']
    ],
    steps:[
      ['Choose the name','For example, hello@oakandedge.example has two parts. “hello” is the name and the part after @ is the domain. You need a domain you control.'],
      ['Decide how you’ll reply','If you just want enquiries delivered to your current inbox, consider forwarding. For replies from the business address, choose a mailbox or a service with sending configured.'],
      ['Test both directions','From another address you control, send a test message to the business address. Reply and check the name and address shown on the return message.']
    ],
    tip:'If you already use business email, check who hosts it and where old messages are stored before changing anything. Keep your passwords private.',
    related:'choosing-a-domain', action:['Compare email setup options','/business-email']
  },
  {
    slug:'choosing-a-domain', icon:'domain', colour:'lilac', category:2, help:'domain',
    request:'Could you help me choose a domain name?',
    title:'How do I choose a domain name?', label:'Choosing a domain?', hint:'Try the say-it-aloud test.',
    keywords:'business website web address url domain registration name co.uk com renewal',
    intro:'A good name should be easy to say on a call and easy to type afterwards. Test a few spellings before you pay.',
    demo:'Which is easier to say?',
    choices:[
      ['With hyphens','You’ll need to say “hyphen” twice. Try reading it aloud without looking at the screen.'],
      ['Without hyphens','Shorter to say, but check the words are still easy to separate when written together.']
    ],
    steps:[
      ['Try it with another person','Say your preferred name once. Ask someone to type what they heard. Compare the result before you explain the spelling.'],
      ['Check it in context','Write it in lowercase, then put “hello@” in front. Look for awkward repeated letters or words that run together.'],
      ['Compare the full cost','Check the endings you want, such as .co.uk and .com. Compare the first year and renewal prices, and check what email or hosting costs separately.']
    ],
    tip:'The examples here are for practice. Search results are a starting point. Confirm the name can be registered before you print it on signs or cards.',
    related:'business-email', action:['Check a domain name','/domains']
  }
];
