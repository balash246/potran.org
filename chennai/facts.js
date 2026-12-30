/* The facts in the Chennai app. This is the file to edit when a name, number, office or link is wrong or out of date.
   How: change only the words between the quotes, keep the commas and brackets, and give your official source in the pull request.
   Most text comes in pairs: English first, then Tamil. If you can't write Tamil, say so in the pull request and someone will help.
   Names shown for councillors, MLAs and MPs must match an official list. No party praise, no accusations, no personal phone numbers.
   Check your edit with: node scripts/check_facts.mjs (it also runs by itself on every pull request). */
// Where corrections go. If both are empty, the app shows no "Something wrong here?" link.
// mail: the public address for mistakes. edit: this file's edit page on GitHub.
const TELL={mail:'fix@potran.org',edit:'https://github.com/balash246/potran.org/edit/main/chennai/facts.js'};
const GCC=['Greater Chennai Corporation','சென்னை மாநகராட்சி'];
const MW=['Metrowater (state water board)','சென்னை குடிநீர் வாரியம் (மாநில அரசு)'];
const own=['This office has its own budget. We have not added it yet.','தனி பட்ஜெட், மாநகராட்சியுடையது அல்ல. இன்னும் சேர்க்கப்படவில்லை.'];
const cr=(n,en,ta)=>[`₹${n} crore for ${en} across the city, 2026-27`,`நகரம் முழுவதும் ${ta} ₹${n} கோடி, 2026-27`];
// id, name, who fixes it, phone, who answers (c councillor, a MLA, p MP), money, note, question
const I=[
['garbage',['Garbage','குப்பை'],GCC,'1913','c',cr(323,'solid waste','திடக்கழிவு மேலாண்மைக்கு'),['Collection and street sweeping are Corporation work. The councillor can press the zone office.','குப்பை அகற்றுவதும் தெரு சுத்தமும் மாநகராட்சி வேலை. கவுன்சிலர் மண்டல அலுவலகத்தை வலியுறுத்தலாம்.'],['How often should garbage be collected on my street, and who checks that it happens?','என் தெருவில் எத்தனை நாளுக்கு ஒருமுறை குப்பை எடுக்க வேண்டும்? அதை யார் சரிபார்க்கிறார்கள்?']],
['road',['Broken road','சேதமடைந்த சாலை'],GCC,'1913','c',cr('725.06','bus route roads','பேருந்து செல்லும் சாலைகளுக்கு'),['The Corporation looks after interior roads and bus route roads. Some main roads belong to the State Highways or National Highways. For those, ask your MLA or MP.','உட்புறச் சாலைகளும் பேருந்துச் சாலைகளும் மாநகராட்சியுடையவை. சில முக்கிய சாலைகள் மாநில அல்லது தேசிய நெடுஞ்சாலைத் துறையுடையவை. அவற்றுக்கு எம்.எல்.ஏ. அல்லது எம்.பி.யிடம் கேளுங்கள்.'],['When was my road last laid, what did it cost, and when will it be repaired?','என் சாலை கடைசியாக எப்போது போடப்பட்டது, எவ்வளவு செலவானது, எப்போது சரிசெய்யப்படும்?']],
['flood',['Rain flooding','மழைநீர் தேக்கம்'],GCC,'1913','c',cr('693.05','storm water drains','மழைநீர் வடிகாலுக்கு'),['Storm water drains are Corporation work. This year\'s first ward fund release is limited to monsoon works like this.','மழைநீர் வடிகால் மாநகராட்சி வேலை. இந்த ஆண்டின் முதல் வார்டு நிதி இதுபோன்ற மழைக்காலப் பணிகளுக்கு மட்டுமே.'],['What did you recommend with this year\'s ₹30 lakh monsoon ward fund, and is the drain on my street in it?','இந்த ஆண்டு ₹30 லட்சம் மழைக்கால வார்டு நிதியில் என்ன பரிந்துரைத்தீர்கள்? என் தெரு வடிகால் அதில் உள்ளதா?']],
['light',['Street light','தெரு விளக்கு'],GCC,'1913','c',cr('41.34','the electrical department','மின் துறைக்கு'),['Street lights are the Corporation\'s job, not the electricity board\'s.','தெரு விளக்கு மாநகராட்சியின் பொறுப்பு, மின்வாரியத்தின் பொறுப்பு அல்ல.'],['How many street lights in our ward are not working, and when will they be fixed?','நம் வார்டில் எத்தனை தெரு விளக்குகள் எரியவில்லை, எப்போது சரியாகும்?']],
['sewage',['Sewage overflow','கழிவுநீர் வழிதல்'],MW,'1916','a',own,['Sewage is not the Corporation\'s work. Metrowater is a state body, so the MLA is the one to press. A councillor can still raise it.','கழிவுநீர் மாநகராட்சி வேலை அல்ல. குடிநீர் வாரியம் மாநில அமைப்பு, எனவே எம்.எல்.ஏ.வை வலியுறுத்துங்கள். கவுன்சிலரும் எடுத்துச் சொல்லலாம்.'],['The sewer on my street keeps overflowing. What have you asked Metrowater to do, and by when?','என் தெருவில் கழிவுநீர் அடிக்கடி வழிகிறது. குடிநீர் வாரியத்திடம் என்ன கேட்டீர்கள், எப்போது முடியும்?']],
['water',['Drinking water','குடிநீர்'],MW,'1916','a',own,['Water supply is run by a state body. Your MLA can raise it with the minister and in the Assembly.','குடிநீர் வழங்குவது மாநில அமைப்பு. எம்.எல்.ஏ. இதை அமைச்சரிடமும் சட்டமன்றத்திலும் எழுப்பலாம்.'],['How many hours of water should our area get, and what are you doing to make sure we get it?','நம் பகுதிக்கு எத்தனை மணி நேரம் தண்ணீர் வர வேண்டும்? அதற்கு நீங்கள் என்ன செய்கிறீர்கள்?']],
['power',['Power cut','மின்வெட்டு'],['TNPDCL (state electricity company)','மின்வாரியம் (மாநில அரசு)'],'94987 94987','a',own,['Electricity is a state subject here. The Corporation and your councillor do not run it.','மின்சாரம் மாநில அரசின் கீழ் உள்ளது. மாநகராட்சியும் கவுன்சிலரும் இதை நடத்துவதில்லை.'],['Why does our area lose power so often, and what upgrade is planned here?','நம் பகுதியில் ஏன் அடிக்கடி மின்வெட்டு? இங்கே என்னென்ன வசதிகளை மேம்படுத்தத் திட்டமிட்டிருக்கிறார்கள்?']],
['bus',['Bus','பேருந்து'],['MTC (state bus company)','மாநகரப் போக்குவரத்துக் கழகம் (மாநில அரசு)'],'149','a',own,['City buses are run by the state. The road they run on is usually the Corporation\'s.','மாநகரப் பேருந்துகளை மாநில அரசு நடத்துகிறது. அவை ஓடும் சாலை பெரும்பாலும் மாநகராட்சியுடையது.'],['Which bus routes in our area were cut or added this year, and why?','இந்த ஆண்டு நம் பகுதியில் எந்தப் பேருந்துகள் நிறுத்தப்பட்டன அல்லது சேர்க்கப்பட்டன, ஏன்?']],
['school',['School','பள்ளி'],['Corporation or State Education Department','மாநகராட்சி அல்லது மாநில கல்வித் துறை'],'1913','c',cr('11.13','education','கல்விக்கு'),['Check the board at the gate. A Chennai School is the Corporation\'s, so ask the councillor. A state government school is for the MLA.','வாசலில் உள்ள பலகையைப் பாருங்கள். சென்னைப் பள்ளி மாநகராட்சியுடையது, கவுன்சிலரிடம் கேளுங்கள். அரசுப் பள்ளி என்றால் எம்.எல்.ஏ.விடம் கேளுங்கள்.'],['What repairs does our Corporation school need, and what has been approved this year?','நம் மாநகராட்சிப் பள்ளிக்கு என்ன பழுதுபார்ப்பு தேவை? இந்த ஆண்டு எது ஒப்புதல் பெற்றது?']],
['clinic',['Health centre','சுகாதார நிலையம்'],GCC,'1913','c',cr('4.30','public health','பொது சுகாதாரத்துக்கு'),['Neighbourhood health centres are the Corporation\'s. Big government hospitals are run by the state, so ask your MLA about those.','பகுதி சுகாதார நிலையங்கள் மாநகராட்சியுடையவை. பெரிய அரசு மருத்துவமனைகள் மாநில அரசுடையவை, அவற்றுக்கு எம்.எல்.ஏ.விடம் கேளுங்கள்.'],['Does our health centre have a doctor and medicines every day? Who checks?','நம் சுகாதார நிலையத்தில் தினமும் மருத்துவரும் மருந்தும் உள்ளதா? யார் சரிபார்க்கிறார்கள்?']],
['park',['Park','பூங்கா'],GCC,'1913','c',cr('28.24','parks and playgrounds','பூங்கா, விளையாட்டு மைதானங்களுக்கு'),['Parks and playgrounds are Corporation work.','பூங்காவும் விளையாட்டு மைதானமும் மாநகராட்சி வேலை.'],['Who maintains our park, how much are they paid, and who checks the work?','நம் பூங்காவை யார் பராமரிக்கிறார்கள், எவ்வளவு தரப்படுகிறது, யார் சரிபார்க்கிறார்கள்?']],
['dog',['Stray dogs','தெரு நாய்கள்'],GCC,'1913','c',['No separate figure found in the budget reports.','பட்ஜெட் செய்திகளில் தனி எண் கிடைக்கவில்லை.'],['Sterilising and vaccinating street dogs is Corporation work.','தெரு நாய்களுக்குக் கருத்தடையும் தடுப்பூசியும் மாநகராட்சி வேலை.'],['How many dogs in our ward were sterilised and vaccinated this year?','இந்த ஆண்டு நம் வார்டில் எத்தனை நாய்களுக்குக் கருத்தடையும் தடுப்பூசியும் போடப்பட்டது?']],
['ration',['Ration shop','ரேஷன் கடை'],['State Civil Supplies Department','மாநில உணவு வழங்கல் துறை'],'1967','a',own,['Ration shops are run under the state, with grain support from the Centre.','ரேஷன் கடைகள் மாநில அரசின் கீழ் இயங்குகின்றன. தானியத்துக்கு மத்திய அரசும் உதவுகிறது.'],['Our ration shop often runs out of stock. What have you done about it?','நம் ரேஷன் கடையில் அடிக்கடி பொருள் இல்லை. நீங்கள் என்ன செய்தீர்கள்?']],
['train',['Train','ரயில்'],['Southern Railway (central government)','தெற்கு ரயில்வே (மத்திய அரசு)'],'139','p',own,['Suburban trains are central. Your MP can raise them in Parliament and with the railway.','புறநகர் ரயில்கள் மத்திய அரசுடையவை. எம்.பி. இதை நாடாளுமன்றத்திலும் ரயில்வேயிடமும் எழுப்பலாம்.'],['What have you asked the railway to improve at our station, and what was the reply?','நம் நிலையத்தில் எதை மேம்படுத்த ரயில்வேயிடம் கேட்டீர்கள்? என்ன பதில் வந்தது?']]
];
const R={c:['councillor','கவுன்சிலர்'],a:['MLA','எம்.எல்.ஏ.'],p:['MP','எம்.பி.']},D={c:['councillor','கவுன்சிலரிடம்'],a:['MLA','எம்.எல்.ஏ.விடம்'],p:['MP','எம்.பி.யிடம்']};
// next elections
const V={c:['Corporation election. The current council\'s term ends in early 2027. No polling date is set, and wards are being redrawn first, so it could come later.','மாநகராட்சித் தேர்தல். இந்த மன்றத்தின் பதவிக்காலம் 2027 தொடக்கத்தில் முடிகிறது. தேர்தல் தேதி இன்னும் இல்லை. முதலில் வார்டு எல்லைகள் மாற்றப்படுவதால் தேர்தல் தாமதமாகலாம்.'],a:['Tamil Nadu Assembly election, next due in 2031.','தமிழ்நாடு சட்டமன்றத் தேர்தல், அடுத்தது 2031இல்.'],p:['Lok Sabha election, next due in 2029.','மக்களவைத் தேர்தல், அடுத்தது 2029இல்.']};
// MPs: area, name, party
const M={N:[['Chennai North','வட சென்னை'],'Kalanidhi Veeraswamy','DMK'],
C:[['Chennai Central','மத்திய சென்னை'],'Dayanidhi Maran','DMK'],
S:[['Chennai South','தென் சென்னை'],'Thamizhachi Thangapandian','DMK'],
P:[['Sriperumbudur','ஸ்ரீபெரும்புதூர்'],'T. R. Baalu','DMK'],
T:[['Tiruvallur','திருவள்ளூர்'],'Sasikanth Senthil','Congress']};
// assembly seats: id, name, name in Tamil, MLA, party, MP area (a letter from the MP list above). An empty name means the seat is vacant.
const S=[
['alandur','Alandur','ஆலந்தூர்','M. Harish','TVK','P'],
['ambattur','Ambattur','அம்பத்தூர்','G. Balamurugan','TVK','P'],
['annanagar','Anna Nagar','அண்ணா நகர்','V. K. Ramkumar','TVK','C'],
['chepauk','Chepauk-Thiruvallikeni','சேப்பாக்கம்-திருவல்லிக்கேணி','Udhayanidhi Stalin','DMK','C'],
['rknagar','Dr. Radhakrishnan Nagar','டாக்டர் ராதாகிருஷ்ணன் நகர்','N. Marie Wilson','TVK','N'],
['egmore','Egmore','எழும்பூர்','Rajmohan','TVK','C'],
['harbour','Harbour','துறைமுகம்','P. K. Sekar Babu','DMK','C'],
['kolathur','Kolathur','கொளத்தூர்','','','N'],
['madhavaram','Madhavaram','மாதவரம்','M. L. Vijay Prabhu','TVK','T'],
['maduravoyal','Maduravoyal','மதுரவாயல்','Rhevanth Charan','TVK','P'],
['mylapore','Mylapore','மயிலாப்பூர்','P. Venkataramanan','TVK','S'],
['perambur','Perambur','பெரம்பூர்','C. Joseph Vijay','TVK','N'],
['royapuram','Royapuram','ராயபுரம்','K. V. Vijay Damu','TVK','N'],
['saidapet','Saidapet','சைதாப்பேட்டை','M. Arul Prakasam','TVK','S'],
['sholinganallur','Sholinganallur','சோழிங்கநல்லூர்','ECR P. Saravanan','TVK','S'],
['tnagar','T. Nagar','தியாகராய நகர்','N. Anand','TVK','S'],
['tvknagar','Thiru-Vi-Ka-Nagar','திரு.வி.க. நகர்','M. R. Pallavi','TVK','N'],
['tvt','Thiruvottiyur','திருவொற்றியூர்','N. Senthil Kumar','TVK','N'],
['thousand','Thousand Lights','ஆயிரம் விளக்கு','J. C. D. Prabhakar','TVK','C'],
['velachery','Velachery','வேளச்சேரி','R. Kumar','TVK','S'],
['villivakkam','Villivakkam','வில்லிவாக்கம்','Aadhav Arjuna','TVK','C'],
['virugambakkam','Virugambakkam','விருகம்பாக்கம்','R. Sabarinathan','TVK','S']
];
// zone names
const Z=[['Thiruvottiyur','திருவொற்றியூர்'],['Manali','மணலி'],['Madhavaram','மாதவரம்'],['Tondiarpet','தண்டையார்பேட்டை'],['Royapuram','ராயபுரம்'],['Thiru-Vi-Ka-Nagar','திரு.வி.க. நகர்'],['Ambattur','அம்பத்தூர்'],['Anna Nagar','அண்ணா நகர்'],['Teynampet','தேனாம்பேட்டை'],['Kodambakkam','கோடம்பாக்கம்'],['Valasaravakkam','வளசரவாக்கம்'],['Alandur','ஆலந்தூர்'],['Adyar','அடையாறு'],['Perungudi','பெருங்குடி'],['Sholinganallur','சோழிங்கநல்லூர்']];
// ward 1 first: area, councillor on the Corporation's list (26 Dec 2026), party when elected in 2022, zone index, then 1 = vacant or 2 = removed from office
const W=[
[["Ennore", "எண்ணூர்"], "M. Sivakumar", "DMK", 0],  // ward 1
[["Kathivakkam", "கத்திவாக்கம்"], "S. Gomathi Santhosh Kumar", "Others", 0],  // ward 2
[["Ernavur", "எர்ணாவூர்"], "B. Tamilarasan", "DMK", 0],  // ward 3
[["Ernavur", "எர்ணாவூர்"], "R. Jayaraman", "CPI(M)", 0],  // ward 4
[["Bharathiyar Nagar, Ernavur", "பாரதியார் நகர், எர்ணாவூர்"], "", "", 0, 2],  // ward 5
[["Thiruvottiyur", "திருவொற்றியூர்"], "M. Samuel Diraviam", "INC", 0],  // ward 6
[["Kargil Nagar, Thiruvottiyur", "கார்கில் நகர், திருவொற்றியூர்"], "K. Karthik", "AIADMK", 0],  // ward 7
[["Thiruvottiyur", "திருவொற்றியூர்"], "V. Rajakumari", "DMK", 0],  // ward 8
[["Thiruvottiyur", "திருவொற்றியூர்"], "Uma Saravanan", "DMK", 0],  // ward 9
[["Thiruvottiyur", "திருவொற்றியூர்"], "T.M. Thaniarasu", "DMK", 0],  // ward 10
[["Thiruvottiyur", "திருவொற்றியூர்"], "Saranya Kalaivanan", "DMK", 0],  // ward 11
[["Kaladipet, Thiruvottiyur", "காலடிப்பேட்டை, திருவொற்றியூர்"], "V. Kaviganesan", "DMK", 0],  // ward 12
[["Thiruvottiyur", "திருவொற்றியூர்"], "R. Susila", "DMK", 0],  // ward 13
[["Thiruvottiyur", "திருவொற்றியூர்"], "C. Banumathi Chanthru", "DMK", 0],  // ward 14
[["Edayanchavadi", "இடையன்சாவடி"], "S. Nandhini", "DMK", 1],  // ward 15
[["Manali New Town, Kadapakkam", "மணலி புதுநகர், கடப்பாக்கம்"], "A. Rajendran", "DMK", 1],  // ward 16
[["Vadaperumbakkam, Kosappur", "வடபெரும்பாக்கம், கொசப்பூர்"], "R. Jaisankar", "AIADMK", 1],  // ward 17
[["Manali", "மணலி"], "M. Sridharan", "AIADMK", 1],  // ward 18
[["Mathur", "மாத்தூர்"], "K. Kasinathan", "DMK", 1],  // ward 19
[["Periya Thoppu, Mathur", "பெரிய தோப்பு, மாத்தூர்"], "A.V. Arumugam", "DMK", 1],  // ward 20
[["Chinna Sekkadu, Manali", "சின்ன சேக்காடு, மணலி"], "R.G. Rajesh Sekar", "AIADMK", 1],  // ward 21
[["Chinna Sekkadu", "சின்ன சேக்காடு"], "A. Theerthy", "INC", 1],  // ward 22
[["Puzhal, Kavankarai", "புழல், காவாங்கரை"], "B. Rajan", "Others", 2],  // ward 23
[["Puzhal, Kathirvedu", "புழல், கதிர்வேடு"], "E. Settu", "AIADMK", 2],  // ward 24
[["Manjampakkam", "மஞ்சம்பாக்கம்"], "Nandagopal .S", "DMK", 2],  // ward 25
[["Madhavaram Milk Colony, Assisi Nagar", "மாதவரம் பால் காலனி, அசிசி நகர்"], "J. Asna Merryshia", "DMK", 2],  // ward 26
[["Moola Chatram, Arul Nagar", "மூல சத்திரம், அருள் நகர்"], "A. Chandran", "DMK", 2],  // ward 27
[["Madhavaram", "மாதவரம்"], "S. Kanimozhisuresh", "DMK", 2],  // ward 28
[["Ponniammanmedu", "பொன்னியம்மன்மேடு"], "Karthikeyan Thirunavukarasu", "DMK", 2],  // ward 29
[["Vinayaga Puram", "விநாயகபுரம்"], "G. Duraiswamy", "DMK", 2],  // ward 30
[["Kathirvedu, Britania Nagar", "கதிர்வேடு, பிரிட்டானியா நகர்"], "Sangeetha .B", "INC", 2],  // ward 31
[["Lakshmipuram, Surapet", "லட்சுமிபுரம், சூரப்பட்டு"], "E. Elumalai", "DMK", 2],  // ward 32
[["Lakshmipuram, Kolathur", "லட்சுமிபுரம், கொளத்தூர்"], "M. Gunasundari", "DMK", 2],  // ward 33
[["Chinna Kodungaiyur", "சின்ன கொடுங்கையூர்"], "K. Sharmila Gandhi", "DMK", 3],  // ward 34
[["Kodungaiyur, Moolakadai", "கொடுங்கையூர், மூலக்கடை"], "S. Jeevan", "Others", 3],  // ward 35
[["Erukkanchery, Sharma Nagar", "எருக்கஞ்சேரி, சர்மா நகர்"], "A.R.R. Malaiswamy", "DMK", 3],  // ward 36
[["MKB Nagar", "எம்.கே.பி. நகர்"], "J. Dilli Babu", "INC", 3],  // ward 37
[["New Washermanpet, Korukkupet", "புதிய வண்ணாரப்பேட்டை, கோருக்குப்பெட்டை"], "Nethaji U Ganesan", "DMK", 3],  // ward 38
[["New Washermanpet, Tollgate", "புதிய வண்ணாரப்பேட்டை, டோல்கேட்"], "K. Devi or Devi Kathiresan", "DMK", 3],  // ward 39
[["Tondiarpet, New Washermanpet", "தண்டையார்பேட்டை, புதிய வண்ணாரப்பேட்டை"], "N. Kumari", "DMK", 3],  // ward 40
[["Korukkupet", "கோருக்குப்பெட்டை"], "B. Vimala", "CPI(M)", 3],  // ward 41
[["Korukkupet, Tondiarpet", "கோருக்குப்பெட்டை, தண்டையார்பேட்டை"], "M. Renuka", "CPI", 3],  // ward 42
[["Tondiarpet", "தண்டையார்பேட்டை"], "N. Pavithra", "DMK", 3],  // ward 43
[["Perambur, Kakkanji Colony", "பெரம்பூர், கக்கன்ஜி காலனி"], "Sarbajaya Das", "DMK", 3],  // ward 44
[["Vyasarpadi", "வியாசர்பாடி"], "G. Gopinath", "Others", 3],  // ward 45
[["Vyasarpadi, Basin Bridge", "வியாசர்பாடி, பேசின் பிரிட்ஜ்"], "S. Anandhi", "DMK", 3],  // ward 46
[["Korukkupet, Washermanpet", "கோருக்குப்பெட்டை, வண்ணாரப்பேட்டை"], "E. Manimegalai Elumalai", "DMK", 3],  // ward 47
[["Washermanpet", "வண்ணாரப்பேட்டை"], "V. Vijayalakshmi Vijayakumar", "DMK", 3],  // ward 48
[["Old Washermanpet", "பழைய வண்ணாரப்பேட்டை"], "D. Elango (alias) D. Elaya Aruna", "DMK", 4],  // ward 49
[["Royapuram", "ராயபுரம்"], "R. Suresh Kumar", "INC", 4],  // ward 50
[["Washermanpet", "வண்ணாரப்பேட்டை"], "Niranjana Jegadeesan", "DMK", 4],  // ward 51
[["Royapuram, Washermanpet", "ராயபுரம், வண்ணாரப்பேட்டை"], "S. Geetha Suresh", "DMK", 4],  // ward 52
[["Moolakothalam, Stanley Nagar", "மூலக்கொத்தளம், ஸ்டான்லி நகர்"], "P. Velanganni", "DMK", 4],  // ward 53
[["Vallalar Nagar (Mint)", "வள்ளலார் நகர்"], "P. Sriramulu", "DMK", 4],  // ward 54
[["George Town, Vallalar Nagar (Mint)", "ஜார்ஜ் டவுன், வள்ளலார் நகர்"], "L. Naveen", "DMK", 4],  // ward 55
[["George Town, Vallalar Nagar (Mint)", "ஜார்ஜ் டவுன், வள்ளலார் நகர்"], "V. Parimalam", "DMK", 4],  // ward 56
[["George Town, Broadway", "ஜார்ஜ் டவுன், பிராட்வே"], "Rajesh Jain", "DMK", 4],  // ward 57
[["Vepery, Park Town", "வேப்பேரி, பூங்கா நகர"], "Rajeshwari Sridhar", "DMK", 4],  // ward 58
[["Sowcarpet, Island Grounds", "சௌகார்பேட்டை, தீவு மைதானம்"], "", "", 4, 1],  // ward 59
[["Mannadi, Parrys Corner", "மண்ணடி, பாரிமுனை"], "Azad .Z", "DMK", 4],  // ward 60
[["Egmore", "எழும்பூர்"], "Fathima Muzaffer Ahmed", "Others", 4],  // ward 61
[["Chintadripet", "சிந்தாதிரிப்பேட்டை"], "Jagadeesan", "DMK", 4],  // ward 62
[["Pudupet", "புதுப்பேட்டை"], "Siva. Raajashekaran", "INC", 4],  // ward 63
[["Senthil Nagar, Rajaji Nagar", "செந்தில் நகர், ராஜாஜி நகர்"], "E. Nagarajan", "DMK", 5],  // ward 64
[["Kolathur", "கொளத்தூர்"], "K. Saradha", "DMK", 5],  // ward 65
[["Thiru Vi Ka Nagar", "திரு.வி.க. நகர்"], "D. Yogapriya Dhanasekar", "DMK", 5],  // ward 66
[["Sembium", "செம்பியம்"], "M. Dawood Bee", "DMK", 5],  // ward 67
[["Periyar Nagar, Jawahar Nagar", "பெரியார் நகர், ஜவஹர் நகர்"], "Amudha Ponnivalavan", "DMK", 5],  // ward 68
[["GKM Colony", "ஜி.கே.எம். காலனி"], "R. Saritha", "DMK", 5],  // ward 69
[["Perambur", "பெரம்பூர்"], "C. Sreedhani", "DMK", 5],  // ward 70
[["Chinnaiyan Colony, Perambur", "சின்னையன் காலனி, பெரம்பூர்"], "Punithavathi Aththiraasan", "DMK", 5],  // ward 71
[["Kannigapuram, Pulianthope", "கன்னிகாபுரம், புளியந்தோப்பு"], "M. Saravanan", "DMK", 5],  // ward 72
[["Pulianthope", "புளியந்தோப்பு"], "C. Ambethvalavan (a) C. Kumarasamy", "Others", 5],  // ward 73
[["Otteri", "ஓட்டேரி"], "R. Priya (Mayor)", "DMK", 5],  // ward 74
[["Secretariat Colony, Otteri", "செயலகக் காலனி, ஓட்டேரி"], "L. Ramani", "DMK", 5],  // ward 75
[["Purasawalkam, Otteri", "புரசைவாக்கம், ஓட்டேரி"], "S. Tamilselvi Sasikumar", "DMK", 5],  // ward 76
[["Pulianthope, Sundarapuram", "புளியந்தோப்பு, சுந்தரபுரம்"], "B. Sumathi", "INC", 5],  // ward 77
[["Purasawalkam, Choolai", "புரசைவாக்கம், சூலை"], "C. Velu", "DMK", 5],  // ward 78
[["Oragadam, Ram Nagar", "ஒரகடம், ராம் நகர்"], "M. Banu Priya", "INC", 6],  // ward 79
[["Pudur, Banu Nagar", "புதூர், பானு நகர்"], "B.K. Murthy", "DMK", 6],  // ward 80
[["Ambattur OT, Venkatapuram", "அம்பத்தூர் பழைய நகரம் (ஓ.டி), வெங்கடபுரம்"], "Dr. G. Shanthakumari", "DMK", 6],  // ward 81
[["Kallikuppam, Karukku", "கள்ளிக்குப்பம், கருக்கு"], "V. Ramesh (a) Neelakandan", "DMK", 6],  // ward 82
[["Puthagaram, Korattur", "புத்தகரம், கொரட்டூர்"], "Usha Nagaraj", "DMK", 6],  // ward 83
[["Korattur", "கொரட்டூர்"], "J. John", "AIADMK", 6],  // ward 84
[["Ambattur", "அம்பத்தூர்"], "K. Porkodi", "DMK", 6],  // ward 85
[["Athipet, Ambattur Industrial Estate", "ஆதிபேட்டை, அம்பத்தூர் தொழிற்பேட்டை"], "M. Kamal", "DMK", 6],  // ward 86
[["Mannurpet", "மண்ணூர்பேட்டை"], "Dr. A.P. Poornima", "DMK", 6],  // ward 87
[["Padi, Anna Nagar West", "பாடி, அண்ணா நகர் மேற்கு"], "G.V. Nagavalli", "DMK", 6],  // ward 88
[["Golden Colony, Collector Nagar", "கோல்டன் காலனி, கலெக்டர் நகர்"], "M.E. Sekar", "DMK", 6],  // ward 89
[["Padi Pudhu Nagar", "பாடி புதுநகர்"], "DSP. Rajagopal", "DMK", 6],  // ward 90
[["Mogappair West", "முகப்பேர் மேற்கு"], "A. Malini", "DMK", 6],  // ward 91
[["Mogappair East", "முகப்பேர் கிழக்கு"], "V. Thilagar", "Others", 6],  // ward 92
[["Mogappair East, Golden George Nagar", "முகப்பேர் கிழக்கு, கோல்டன் ஜார்ஜ் நகர்"], "Uma Santhanam", "DMK", 6],  // ward 93
[["SIDCO Nagar, Villivakkam", "சிட்கோ நகர், வில்லிவாக்கம்"], "K.P. Jain", "DMK", 7],  // ward 94
[["Villivakkam", "வில்லிவாக்கம்"], "Sudha Deenadhayalan", "DMK", 7],  // ward 95
[["ICF Colony, Ayanavaram", "ஐ.சி.எஃப். காலனி, அயனாவரம்"], "S. Dhanalakshmi", "INC", 7],  // ward 96
[["Ayanavaram", "அயனாவரம்"], "Latha (a) Lathavasu", "DMK", 7],  // ward 97
[["Ayanavaram", "அயனாவரம்"], "A. Priyadharshini", "CPI(M)", 7],  // ward 98
[["Purasawalkam", "புரசைவாக்கம்"], "Parithielamsurithi", "DMK", 7],  // ward 99
[["Kilpauk, Kellys", "கீழ்ப்பாக்கம், கெல்லீஸ்"], "Vasanthi Paramasivam", "DMK", 7],  // ward 100
[["Shenoy Nagar, Kilpauk Garden", "ஷெனாய் நகர், கீழ்ப்பாக்கம் கார்டன்"], "Matilda Govindaraj", "DMK", 7],  // ward 101
[["Anna Nagar East", "அண்ணா நகர் கிழக்கு"], "K. Rani", "DMK", 7],  // ward 102
[["Anna Nagar, Shanthi Colony", "அண்ணா நகர், சாந்தி காலனி"], "Pushpalatha Jaisankar", "DMK", 7],  // ward 103
[["Anna Nagar, Thirumangalam", "அண்ணா நகர், திருமங்கலம்"], "T.V. Shemmozhi", "DMK", 7],  // ward 104
[["Arumbakkam", "அரும்பாக்கம்"], "N. Adiyaman", "DMK", 7],  // ward 105
[["NGO Colony, Choolaimedu", "என்.ஜி.ஓ. காலனி, சூளைமேடு"], "N. Ramalingam", "DMK", 7],  // ward 106
[["Aminjikarai, Mehta Nagar", "அமைந்தக்கரை, மேத்தா நகர்"], "V. Kiran Sharmilee", "Others", 7],  // ward 107
[["Chetpet", "சேத்துப்பட்டு"], "L. Sunderrajan", "DMK", 7],  // ward 108
[["Choolaimedu", "சூளைமேடு"], "Suganya .E", "INC", 8],  // ward 109
[["Nungambakkam", "நுங்கம்பாக்கம்"], "N. Chitrarasu", "DMK", 8],  // ward 110
[["Thousand Lights", "ஆயிரம் விளக்கு"], "Nandhini .M.A", "DMK", 8],  // ward 111
[["Trustpuram, Kodambakkam", "டிரஸ்ட் புரம், கோடம்பாக்கம்"], "Elizabeth Augustine", "DMK", 8],  // ward 112
[["Nungambakkam, Tirumurthy Nagar", "நுங்கம்பாக்கம், திருமூர்த்தி நகர்"], "Mrs. Prema Suesh", "DMK", 8],  // ward 113
[["Triplicane, Chepauk", "திருவல்லிக்கேணி, சேப்பாக்கம்"], "S. Madhan Mohan", "DMK", 8],  // ward 114
[["Royapettah", "ராயப்பேட்டை"], "V. Eswari Venkatesan", "DMK", 8],  // ward 115
[["Triplicane", "திருவல்லிக்கேணி"], "A.R.P.M. Kamaraj (a) Dhana Sekaran", "DMK", 8],  // ward 116
[["T. Nagar, Teynampet", "தி. நகர், தேனாம்பேட்டை"], "P. Thirumalai", "DMK", 8],  // ward 117
[["Gopalapuram, Teynampet", "கோபாலபுரம், தேனாம்பேட்டை"], "Mrs. Malliga Yuvaraj", "DMK", 8],  // ward 118
[["Royapettah, CIT Colony", "ராயப்பேட்டை, சி ஐ டி காலனி"], "V. Kamala Chezhiyan", "DMK", 8],  // ward 119
[["Triplicane, Lloyds Colony", "திருவல்லிக்கேணி, லாயிட்ஸ் காலனி"], "Mangai Rajkumar", "DMK", 8],  // ward 120
[["Mylapore", "மயிலாப்பூர்"], "K. Mathivanan", "DMK", 8],  // ward 121
[["Nandanam, Teynampet", "நந்தனம், தேனாம்பேட்டை"], "", "", 8, 1],  // ward 122
[["Alwarpet, Raja Annamalai Puram", "ஆழ்வார்பேட்டை, இராஜா அண்ணாமலைபுரம்"], "M. Saraswathi", "CPI(M)", 8],  // ward 123
[["Mylapore", "மயிலாப்பூர்"], "K. Vimala", "DMK", 8],  // ward 124
[["Mylapore, Santhome", "மயிலாப்பூர், சாந்தோம்"], "A. Revathy", "DMK", 8],  // ward 125
[["Mandaveli, Foreshore Estate", "மந்தைவெளி, பட்டினம்பாக்கம்"], "Amirda Varshini", "INC", 8],  // ward 126
[["Koyambedu", "கோயம்பேடு"], "P. Logu", "DMK", 9],  // ward 127
[["Virugambakkam", "விருகம்பாக்கம்"], "R. Stella Jasmine Rathna", "DMK", 9],  // ward 128
[["Saligramam", "சாலிகிராமம்"], "M. Ravi Shankar", "DMK", 9],  // ward 129
[["Vadapalani", "வடபழனி"], "S. Baskar", "DMK", 9],  // ward 130
[["Ashok Nagar, West Mambalam", "அஷோக் நகர், மேற்கு மாம்பலம்"], "M. Gomathi", "DMK", 9],  // ward 131
[["Kodambakkam", "கோடம்பாக்கம்"], "B. Karthika Baskar", "DMK", 9],  // ward 132
[["T. Nagar", "தி. நகர்"], "K. Elumalai", "DMK", 9],  // ward 133
[["West Mambalam", "மேற்கு மாம்பலம்"], "Uma Anandan", "BJP", 9],  // ward 134
[["Ashok Nagar", "அஷோக் நகர்"], "Shanthi (a) Yazhini", "", 9],  // ward 135
[["K.K. Nagar", "கே.கே. நகர்"], "Nilavarasi Durairaj", "DMK", 9],  // ward 136
[["K.K. Nagar, Nesapakkam", "கே.கே. நகர், நெசப்பாக்கம்"], "K. Dhanasekaran", "DMK", 9],  // ward 137
[["MGR Nagar, Jafferkhanpet", "எம்.ஜி.ஆர் நகர், ஜாஃபர்கான் பேட்டை"], "K. Kannan", "DMK", 9],  // ward 138
[["West Saidapet", "மேற்கு சைதாப்பேட்டை"], "P. Subramani", "Others", 9],  // ward 139
[["West Saidapet, West Mambalam", "மேற்கு சைதாப்பேட்டை, மேற்கு மாம்பலம்"], "M. Sridharan", "DMK", 9],  // ward 140
[["CIT Nagar, Kannammapet", "சி.ஐ.டி. நகர், கண்ணம்மாபேட்டை"], "Raja Anbazhzgan", "DMK", 9],  // ward 141
[["Saidapet", "சைதாப்பேட்டை"], "M. Krishnamoorthy", "DMK", 9],  // ward 142
[["Nolambur", "நொளம்பூர்"], "V. Rajan", "DMK", 10],  // ward 143
[["Maduravoyal", "மதுரவாயல்"], "E. Stalin", "DMK", 10],  // ward 144
[["Nerkundram", "நெற்குன்றம்"], "T. Sathyanathan", "AIADMK", 10],  // ward 145
[["Alapakkam, Maduravoyal", "அலப்பாக்கம், மதுரவாயல்"], "", "", 10, 1],  // ward 146
[["Karambakkam", "காரம்பாக்கம்"], "Mrs. Ramani Madhavan", "DMK", 10],  // ward 147
[["Nerkundram, Balakrishna Nagar", "நெற்குன்றம், பாலகிருஷ்ணா நகர்"], "V.V. Giridharan", "Others", 10],  // ward 148
[["Valasaravakkam", "வளசரவாக்கம்"], "Selvi Ramesh", "DMK", 10],  // ward 149
[["Vanagaram", "வானகரம்"], "Hemalatha Ganapathy", "DMK", 10],  // ward 150
[["Porur", "போரூர்"], "S. Shankar Ganesh", "DMK", 10],  // ward 151
[["Valasaravakkam", "வளசரவாக்கம்"], "S. Bharathi", "DMK", 10],  // ward 152
[["Porur", "போரூர்"], "Mrs. Santhi Ramalingam", "DMK", 10],  // ward 153
[["Ramapuram", "ராமாவரம்"], "V. Selvakumar", "DMK", 10],  // ward 154
[["Ramapuram", "ராமாவரம்"], "K. Raju", "DMK", 10],  // ward 155
[["Mugalivakkam", "முகலிவாக்கம்"], "J. Selvendiran", "DMK", 11],  // ward 156
[["Manapakkam", "மணப்பாக்கம்"], "P. Usharani Pandiyan", "", 11],  // ward 157
[["Nandambakkam", "நந்தம்பாக்கம்"], "G.K. Bharathi", "DMK", 11],  // ward 158
[["Meenambakkam", "மீனம்பாக்கம்"], "S. Amudhapriya", "DMK", 11],  // ward 159
[["Alandur", "ஆலந்தூர்"], "P.M. Brindhaa Shrri", "DMK", 11],  // ward 160
[["Alandur, Adambakkam", "ஆலந்தூர், ஆதம்பாக்கம்"], "S. Renuka", "DMK", 11],  // ward 161
[["Thillai Ganga Nagar", "தில்லை கங்கா நகர்"], "A. Solomon", "DMK", 11],  // ward 162
[["Adambakkam, Alandur", "ஆதம்பாக்கம், ஆலந்தூர்"], "Poongodi Jagadeeswaran", "DMK", 11],  // ward 163
[["Pazhavanthangal, Nanganallur", "பழவந்தாங்கல், நங்கநல்லூர்"], "Devi Jesudoss", "DMK", 11],  // ward 164
[["Adambakkam, Ram Nagar", "ஆதம்பாக்கம், ராம் நகர்"], "", "", 11, 1],  // ward 165
[["Moovarasampettai, Nanganallur", "மூவரசம்பேட்டை, நங்கநல்லூர்"], "N. Chandran", "DMK", 11],  // ward 166
[["Nanganallur", "நங்கநல்லூர்"], "Durga Devi Natarajan", "DMK", 11],  // ward 167
[["Ekkattuthangal", "ஈக்காட்டுத்தாங்கல்"], "D. Mohan Kumar", "DMK", 13],  // ward 168
[["Little Mount, Srinagar Colony", "சின்னமலை, ஸ்ரீநகர் காலனி"], "M. Magesh Kumaar (Deputy Mayor)", "DMK", 13],  // ward 169
[["Kotturpuram", "கோட்டூர்புரம்"], "K.R. Kathir Murugan", "", 12],  // ward 170
[["MRC Nagar, Raja Annamalai Puram", "எம்.ஆர்.சி. நகர், இராஜா அண்ணாமலைபுரம்"], "R. Geetha", "DMK", 12],  // ward 171
[["Guindy", "கிண்டி"], "R. Durairaj", "DMK", 12],  // ward 172
[["Adyar, Gandhi Nagar", "அடையாறு, காந்தி நகர்"], "D. Subashini", "INC", 12],  // ward 173
[["Besant Nagar, Adyar", "பெசன்ட் நகர், அடையாறு"], "M. Rathika", "DMK", 12],  // ward 174
[["Velachery, Dr Ambedkar Nagar", "வேளச்சேரி, டாக்டர் அம்பேத்கர் நகர்"], "Maheswari Murugavel", "DMK", 12],  // ward 175
[["Velachery, AGS Officers Colony", "வேளச்சேரி, ஏ.ஜி.எஸ். அலுவலர் காலனி"], "V. Anandam", "DMK", 12],  // ward 176
[["Velachery", "வேளச்சேரி"], "P. Manimaran", "DMK", 12],  // ward 177
[["Taramani", "தரமணி"], "S. Baskaran", "DMK", 12],  // ward 178
[["Thiruvanmiyur", "திருவான்மியூர்"], "Kayalvizhi Jayakumar", "DMK", 12],  // ward 179
[["Thiruvanmiyur, PTC Colony", "திருவான்மியூர், பி.டி.சி. காலனி"], "K. Visalakshi", "DMK", 12],  // ward 180
[["Kottivakkam", "கொட்டிவாக்கம்"], "D. Viswanathan", "DMK", 12],  // ward 181
[["Perungudi, Kandanchavadi", "பெருங்குடி, கந்தன்சாவடி"], "K.P.K. Sathish Kumar", "AIADMK", 12],  // ward 182
[["Palavakkam", "பாலவாக்கம்"], "Dr. Tamilarasi Somu", "DMK", 13],  // ward 183
[["Perungudi", "பெருங்குடி"], "S. V. Ravichandran", "DMK", 13],  // ward 184
[["Ullagaram", "உல்லகரம்"], "D. Sharmila Devi", "DMK", 13],  // ward 185
[["Puzhuthivakkam", "புழுதிவாக்கம்"], "J.K. Manikandan", "DMK", 13],  // ward 186
[["Madipakkam", "மடிப்பாக்கம்"], "J. Sherly Thomas", "DMK", 13],  // ward 187
[["Madipakkam", "மடிப்பாக்கம்"], "S. Sameena", "DMK", 13],  // ward 188
[["Pallikaranai", "பள்ளிக்கரணை"], "", "", 13, 2],  // ward 189
[["Pallikaranai", "பள்ளிக்கரணை"], "P. Sivaprakasam", "AIADMK", 13],  // ward 190
[["Jalladiampet", "ஜல்லடியன்பேட்டை"], "J.L. Lakshmi", "AIADMK", 13],  // ward 191
[["Neelankarai", "நீலாங்கரை"], "V.E. Mathiyalagan", "DMK", 14],  // ward 192
[["Thoraipakkam", "துறைப்பாக்கம்"], "T.C. Govindasamy", "AIADMK", 14],  // ward 193
[["Injambakkam", "ஈஞ்சம்பாக்கம்"], "K. Vimala Karna", "Others", 14],  // ward 194
[["Okkiyampet, Mettukuppam", "ஒக்கியம்பேட்டை, மேட்டுக்குப்பம்"], "K. Ekambaram", "DMK", 14],  // ward 195
[["Kannagi Nagar, Okkiyampet", "கண்ணகி நகர், ஒக்கியம்பேட்டை"], "K. Ashwini Karuna", "AIADMK", 14],  // ward 196
[["Panaiyur, Uthandi", "பனையூர், உத்தண்டி"], "S. Menaga", "AIADMK", 14],  // ward 197
[["Karapakkam", "காரப்பாக்கம்"], "Leo. N. Sundaram", "Others", 14],  // ward 198
[["Sholinganallur", "சோழிங்கநல்லூர்"], "G. Shankar", "DMK", 14],  // ward 199
[["Semmancheri", "செம்மஞ்சேரி"], "A. Murugesan", "DMK", 14]  // ward 200
];
// Corporation budget 2026-27, in crore rupees
const B=[
[['Bus route roads','பேருந்துச் சாலைகள்'],725.06],
[['Storm water drains','மழைநீர் வடிகால்'],693.05],
[['Buildings','கட்டடங்கள்'],400],
[['Solid waste','திடக்கழிவு'],323],
[['Bridges','பாலங்கள்'],130.03],
[['Special projects','சிறப்புத் திட்டங்கள்'],85.03],
[['Electrical','மின் துறை'],41.34],
[['Parks, playgrounds','பூங்கா, மைதானம்'],28.24],
[['Education','கல்வி'],11.13],
[['Public health','பொது சுகாதாரம்'],4.3]
];
// Finished work, from two official records only. C: the Corporation's own report on its 2025-26 budget promises, February 2026.
// M: works marked completed on the government's MP fund site, read 30 December 2026. No leader is named or scored.
// topic, what got done, what was promised or what it cost, record
const DONE=[
['school',['2,300 globes given to 211 schools','211 பள்ளிகளுக்கு 2,300 புவி உருண்டைகள்'],['Promised: 2,300','வாக்குறுதி: 2,300'],'C'],
['school',['50 school playgrounds levelled','50 பள்ளி மைதானங்கள் சமன்படுத்தப்பட்டன'],['Promised: 50','வாக்குறுதி: 50'],'C'],
['school',['141 sports teachers hired on contract','141 உடற்கல்வி ஆசிரியர்கள் ஒப்பந்தத்தில் நியமனம்'],['Promised: 141','வாக்குறுதி: 141'],'C'],
['school',['Lab equipment for 15 schools in north Chennai','வட சென்னையில் 15 பள்ளிகளுக்கு ஆய்வகக் கருவிகள்'],['₹6.25 lakh each, September and October 2025','தலா ₹6.25 லட்சம், செப்டம்பர், அக்டோபர் 2025'],'M'],
['school',['Smart boards for 7 classrooms, NS Garden','NS கார்டன் பள்ளியில் 7 வகுப்பறைகளுக்கு ஸ்மார்ட் பலகைகள்'],['₹13 lakh, March 2026','₹13 லட்சம், மார்ச் 2026'],'M'],
['clinic',['Lifts working in 21 health centres','21 சுகாதார நிலையங்களில் மின்தூக்கி (லிஃப்ட்)'],['Promised: 22','வாக்குறுதி: 22'],'C'],
['clinic',['Care for older people opened in 3 health centres','3 சுகாதார நிலையங்களில் முதியோர் பிரிவு'],['Promised: 3','வாக்குறுதி: 3'],'C'],
['clinic',['Heart-restart machines for 19 Corporation hospitals','19 மாநகராட்சி மருத்துவமனைகளுக்கு இதயத் துடிப்பை மீட்கும் கருவிகள்'],['Promised: 19','வாக்குறுதி: 19'],'C'],
['clinic',['New floor on the health centre, Radhakrishnan Salai, ward 133','ராதாகிருஷ்ணன் சாலை சுகாதார நிலையத்தில் புதிய தளம், வார்டு 133'],['₹1.05 crore, February 2026','₹1.05 கோடி, பிப்ரவரி 2026'],'M'],
['park',['133 playground works finished','133 விளையாட்டுத் திடல் பணிகள் முடிந்தன'],['Planned: 160. Two were dropped.','திட்டம்: 160. இரண்டு கைவிடப்பட்டன.'],'C'],
['park',['178 parks repaired','178 பூங்காக்கள் சீரமைக்கப்பட்டன'],['Promised: 300','வாக்குறுதி: 300'],'C'],
['park',['Reading corners in 31 parks','31 பூங்காக்களில் வாசிப்பு இடங்கள்'],['Promised: 70','வாக்குறுதி: 70'],'C'],
['park',['Open gym at CDH park, ward 43','CDH பூங்காவில் திறந்தவெளி உடற்பயிற்சிக் கூடம், வார்டு 43'],['₹14.8 lakh, February 2026','₹14.8 லட்சம், பிப்ரவரி 2026'],'M'],
['park',['Roadside park on VOC Nagar South Street, ward 40','வ.உ.சி. நகர் தெற்குத் தெருவில் சாலையோரப் பூங்கா, வார்டு 40'],['₹23.7 lakh, November 2025','₹23.7 லட்சம், நவம்பர் 2025'],'M'],
['dog',['1,47,538 street dogs given rabies vaccine','1,47,538 தெரு நாய்களுக்கு வெறிநாய்க்கடி தடுப்பூசி'],['Promised: 1,80,000','வாக்குறுதி: 1,80,000'],'C'],
['garbage',['446 cameras watching garbage dumping spots','குப்பை கொட்டும் இடங்களில் 446 கேமராக்கள்'],['Promised: 400','வாக்குறுதி: 400'],'C'],
['garbage',['20 road sweeping machines bought and in use','20 சாலை சுத்தம் செய்யும் இயந்திரங்கள் வாங்கிப் பயன்பாட்டில்'],['Promised: 20','வாக்குறுதி: 20'],'C'],
['flood',['Pumps and generators finished at 6 road subways','6 சுரங்கப்பாதைகளில் நீர் வெளியேற்றும் மோட்டார், ஜெனரேட்டர் பணி முடிந்தது'],['Promised: 18','வாக்குறுதி: 18'],'C'],
['road',['New road on NSK Street and Shanmugam Street, ward 129','NSK தெரு, சண்முகம் தெருவில் புதிய சாலை, வார்டு 129'],['₹17.5 lakh, October 2025','₹17.5 லட்சம், அக்டோபர் 2025'],'M'],
['light',['Tall street lamps in Thideer Nagar','திடீர் நகரில் உயர்கம்ப விளக்குகள்'],['₹9.8 lakh, July 2025','₹9.8 லட்சம், ஜூலை 2025'],'M']];
const REC={C:['https://chennaicorporation.gov.in/gcc/Budget_2026-2027/Action%20Taken%20Report%20on%202025-2026.pdf',['Corporation report, February 2026','மாநகராட்சி அறிக்கை, பிப்ரவரி 2026']],M:['https://mplads.mospi.gov.in/digigov/dashboard.html',['Government MP fund site','அரசு எம்.பி. நிதித் தளம்']]};
// ---- more on each leader, shown on the Leaders screen under "More" ----
// when they were elected
const ELECTED={c:['February 2022, for five years','பிப்ரவரி 2022, ஐந்து ஆண்டுகளுக்கு'],a:['May 2026','மே 2026'],p:['June 2024','ஜூன் 2024']};
// this year's money, and who approves the work
const FUND={
c:[['₹30 lakh of this year\'s money had been released by September 2026, mostly for rain and flood works.','இந்த ஆண்டுப் பணத்தில் ₹30 லட்சம் செப்டம்பர் 2026க்குள் விடுவிக்கப்பட்டது. பெரும்பாலும் மழை, வெள்ளப் பணிகளுக்கு.'],['The councillor suggests works. Corporation officials approve and do them.','கவுன்சிலர் பணிகளைப் பரிந்துரைக்கிறார். மாநகராட்சி அதிகாரிகள் ஒப்புதல் அளித்துச் செய்கிறார்கள்.']],
a:[['₹3 crore, plus ₹54 lakh for GST. It is the same for every MLA in the state.','₹3 கோடி, GSTக்கு கூடுதலாக ₹54 லட்சம். மாநிலத்தில் எல்லா எம்.எல்.ஏ.க்களுக்கும் ஒரே அளவு.'],['The MLA suggests works. The District Collector approves them.','எம்.எல்.ஏ. பணிகளைப் பரிந்துரைக்கிறார். மாவட்ட ஆட்சியர் ஒப்புதல் அளிக்கிறார்.']],
p:[['₹5 crore. It is the same for every MP in the Lok Sabha.','₹5 கோடி. மக்களவையின் எல்லா எம்.பி.க்களுக்கும் ஒரே அளவு.'],['The MP suggests works. District officials approve and do them. The government site lists them.','எம்.பி. பணிகளைப் பரிந்துரைக்கிறார். மாவட்ட அதிகாரிகள் ஒப்புதல் அளித்துச் செய்கிறார்கள். அரசுத் தளத்தில் பட்டியல் உள்ளது.']]};
// where each leader's facts come from: name, link
const FROM={
c:[['Corporation list of councillors','https://chennaicorporation.gov.in/gcc/council/council-address/'],['DT Next, ward fund','https://www.dtnext.in/news/chennai/greater-chennai-corporation-releases-rs-6060-crore-ward-funds-after-five-months-delay-30-lakh-per-ward-ahead-of-monsoon']],
a:[['Citizen Matters, new MLAs','https://citizenmatters.in/chennai-meet-your-new-mlas/'],['State page on the MLA fund','https://tnrd.tn.gov.in/schemes/st_mlacds.html']],
p:[['Citizen Matters, MPs elected in 2024','https://citizenmatters.in/chennai-elections-new-mps-lok-sabha-dmk-bjp/'],['Government MP fund site','https://mplads.mospi.gov.in/digigov/dashboard.html']]};
// a second job a person also holds, by assembly seat
const ALSO={perambur:['Chief Minister of Tamil Nadu since 10 May 2026','தமிழ்நாடு முதல்வர், 10 மே 2026 முதல்'],rknagar:['Finance Minister of Tamil Nadu','தமிழ்நாடு நிதி அமைச்சர்']};
// who runs the whole city and the state: job, name, since when
const CITY=[
[['Mayor','மேயர்'],'R. Priya',['since 4 March 2022','4 மார்ச் 2022 முதல்']],
[['Deputy Mayor','துணை மேயர்'],'M. Magesh Kumaar',['since 4 March 2022','4 மார்ச் 2022 முதல்']],
[['Chief Minister','முதல்வர்'],'C. Joseph Vijay',['since 10 May 2026','10 மே 2026 முதல்']]];
const CITYFROM=[['DT Next, council meetings, May 2026','https://www.dtnext.in/amp/story/news/chennai/chennai-corporation-council-meeting-delayed-for-third-month-councillors-flag-civic-apathy'],['DT Next, zone committees, March 2022','https://www.dtnext.in/news/chennai/list-of-zonal-committee-chairmen-of-chennai-corporation-vpf'],['Scroll, Chief Minister','https://scroll.in/latest/1092741/scroll_in']];
// the ward whose councillor was elected in March 2022 to chair each zone's committee, zone 1 first. 0 means we found no name.
const CHAIR=[10,20,25,38,54,69,80,94,114,142,143,166,172,0,192];
// which leader's money can pay for something: thing, answer, note, link
const PAYS=[
[['Rain and flood work on your street','உங்கள் தெருவில் மழை, வெள்ளப் பணி'],['Councillor','கவுன்சிலர்'],['This year\'s ward money is mostly for this.','இந்த ஆண்டு வார்டுப் பணம் பெரும்பாலும் இதற்கே.'],'https://www.dtnext.in/news/chennai/chennai-councillors-object-to-curbs-on-rs-30-lakh-ward-fund'],
[['Government school building','அரசுப் பள்ளிக் கட்டடம்'],['MLA','எம்.எல்.ஏ.'],['Allowed from the MLA fund.','எம்.எல்.ஏ. நிதியில் அனுமதி உண்டு.'],'https://www.dtnext.in/amp/story/news/tamilnadu/mlacds-funds-to-be-used-for-tn-govt-school-infrastructure-831601'],
[['Anganwadi furniture and equipment','அங்கன்வாடி மேசை, நாற்காலி, பொருட்கள்'],['MLA','எம்.எல்.ஏ.'],['Allowed since the rules changed in 2026.','2026இல் விதிகள் மாறியதிலிருந்து அனுமதி உண்டு.'],'https://www.dtnext.in/news/tamilnadu/tn-govt-amends-mlacds-norms-to-allow-purchase-of-equipment-furniture-for-anganwadis'],
[['Bus shelter','பேருந்து நிழற்குடை'],['MP','எம்.பி.'],['35 of the 137 works from the three Chennai MPs in 2019 to 2024 were bus shelters.','2019 முதல் 2024 வரை மூன்று சென்னை எம்.பி.க்களின் 137 பணிகளில் 35 நிழற்குடைகள்.'],'https://www.magzter.com/fr/stories/newspaper/The-New-Indian-Express/CHENNAI-MPS-SCORED-100100-IN-FUND-USAGE'],
[['Statue or temple work','சிலை, கோவில் பணி'],['Not from ward money','வார்டுப் பணத்தில் இல்லை'],['The Corporation has told councillors not to use it for these.','இவற்றுக்குப் பயன்படுத்தக் கூடாது என்று மாநகராட்சி கவுன்சிலர்களிடம் கூறியுள்ளது.'],'https://www.dtnext.in/news/chennai/dont-use-ward-development-fund-for-temple-projects-and-statues-chennai-corporation-tells-councillors-839459']];
// ward money for each councillor, in lakh rupees: year, amount
const GREW=[['2022-23',35],['2023-24',40],['2024-25',50],['2025-26',60]];
// every source: name, link
const SRC=[
['Mayor, Deputy Mayor and the council, DT Next, May 2026','https://www.dtnext.in/amp/story/news/chennai/chennai-corporation-council-meeting-delayed-for-third-month-councillors-flag-civic-apathy'],
['Zone committee chairs, DT Next, March 2022','https://www.dtnext.in/news/chennai/list-of-zonal-committee-chairmen-of-chennai-corporation-vpf'],
['Chief Minister, Scroll, May 2026','https://scroll.in/latest/1092741/scroll_in'],
['Finance Minister and state budget, PRS','https://prsindia.org/files/budget/budget_state/tamil-nadu/2026/Budget_Analysis_2026-27-TN.pdf'],
['How the MLA fund works, Tamil Nadu Rural Development','https://tnrd.tn.gov.in/schemes/st_mlacds.html'],
['MLA fund for school buildings, DT Next','https://www.dtnext.in/amp/story/news/tamilnadu/mlacds-funds-to-be-used-for-tn-govt-school-infrastructure-831601'],
['MLA fund for anganwadis, DT Next','https://www.dtnext.in/news/tamilnadu/tn-govt-amends-mlacds-norms-to-allow-purchase-of-equipment-furniture-for-anganwadis'],
['MPs elected in 2024, Citizen Matters','https://citizenmatters.in/chennai-elections-new-mps-lok-sabha-dmk-bjp/'],
['What Chennai MPs spent on, New Indian Express, October 2025','https://www.magzter.com/fr/stories/newspaper/The-New-Indian-Express/CHENNAI-MPS-SCORED-100100-IN-FUND-USAGE'],
['What ward money cannot pay for, DT Next','https://www.dtnext.in/news/chennai/dont-use-ward-development-fund-for-temple-projects-and-statues-chennai-corporation-tells-councillors-839459'],
['Ward fund 2022-23, DT Next','https://www.dtnext.in/city/2022/04/09/ward-development-fund-increased'],
['Ward fund 2023-24, DT Next','https://www.dtnext.in/amp/story/news/chennai/gcc-budget-councillors-claim-development-fund-insufficient'],
['Ward fund 2024-25, DT Next','https://www.dtnext.in/amp/story/news/tamilnadu/development-fund-for-councillors-increased-to-rs-50-lakh-for-fy-2024-25-769570'],
['Ward fund 2025-26, DT Next','https://www.dtnext.in/news/chennai/chennai-corporation-budget-over-rs-5000-cr-revenue-expected-in-2025-26-fiscal-826943'],
['Corporation report on its 2025-26 promises, February 2026',REC.C[0]],
['MP fund works marked completed, read 30 December 2026',REC.M[0]],
['MLAs elected in 2026, Citizen Matters','https://citizenmatters.in/chennai-meet-your-new-mlas/'],
['MLAs for Alandur and Maduravoyal, Oneindia','https://www.oneindia.com/chennai/tvk-winners-list-full-list-of-108-mlas-in-thalapathy-vijays-party-in-tamil-nadu-elections-8077875.html'],
['Corporation budget 2026-27, DT Next, February 2026','https://www.dtnext.in/news/chennai/chennai-corporation-budget-rs-725-crore-bus-route-roads-department-gets-lions-share'],
['Ward fund release, DT Next, September 2026','https://www.dtnext.in/news/chennai/greater-chennai-corporation-releases-rs-6060-crore-ward-funds-after-five-months-delay-30-lakh-per-ward-ahead-of-monsoon'],
['Limits on the ward fund, DT Next, September 2026','https://www.dtnext.in/news/chennai/chennai-councillors-object-to-curbs-on-rs-30-lakh-ward-fund'],
['MLA fund rules 2026-27, DT Next, August 2026','https://www.dtnext.in/news/tamilnadu/tamil-nadu-government-issues-mlacds-guidelines'],
['How the MP fund works, The Better India, October 2026','https://thebetterindia.com/governance/how-to-track-mplads-spending-mp-funds-rti-12660957'],
['Who runs which service, Citizen Matters','https://citizenmatters.in/chennai-governance-corporation-mtc-railways-cmrl-tnpcb-tnhb/'],
['Corporation complaint portal','https://gccservices.in/pgr'],
['Corporation complaint channels, ProAgenda','https://proagenda.co.in/guides/complaint-greater-chennai-corporation'],
['CM helpline questions and answers','https://cmhelpline.tnega.org/portal/en/kb/articles/tamil-nadu-cm-helpline-faqs'],
['State RTI rules','https://rtionline.tn.gov.in/guidelines.php'],
['RTI questions and answers, Tamil Nadu Information Commission (checked 30 December 2026)','https://tnsic.gov.in/faq.php'],
['Right to Information Act, 2005 (checked 30 December 2026)','https://cic.gov.in/sites/default/files/RTI_English.pdf'],
['RTI fees and deadlines in Tamil Nadu, RTI Wiki','https://righttoinformation.wiki/file-rti-tamil-nadu'],
['Central grievance portal guide, RTI Wiki','https://righttoinformation.wiki/complaints/cpgrams-complaint'],
['How to complain to DVAC','https://www.dvac.tn.gov.in/FAQ.html'],
['Local Bodies Ombudsman','https://www.tnlbo.tn.gov.in/functions_english.html'],
['Lokayukta','https://tamilnadulokayukta.tn.gov.in/en/home'],
['MLA institutional email directory, Tamil Nadu Legislative Assembly (checked 27 December 2026)','https://assembly.tn.gov.in/17thassembly_members.php'],
['Government contact directory (MLAs link; checked 27 December 2026)','https://www.tn.gov.in/contact_directory.php'],
['Kolathur vacancy, Gazette No. 498 (checked 27 December 2026)','https://www.stationeryprinting.tn.gov.in/extraordinary/2026/498_Ex_II_1_2026.pdf#page=1'],
['MP contact details, Parliament','https://sansad.in/ls/members'],
['How the council meets, Citizen Matters','https://citizenmatters.in/elected-council-gcc-chennai-ripon-mayor-councillor-ward/'],
['How the Corporation works, Citizen Matters','https://citizenmatters.in/gcc-greater-chennai-corporation-and-how-it-functions-local-elected-council'],
['Who lays which roads, Citizen Matters','https://citizenmatters.in/all-you-need-to-know-about-laying-roads-in-chennai/'],
['Metrowater complaint numbers','https://cmwssb.tn.gov.in/node/106'],
['Bus complaints on 149, DT Next','https://www.dtnext.in/news/tamilnadu/mtc-asks-passengers-to-register-complain-on-buses-skipping-stops-through-toll-free-number-149-781631'],
['Power complaint number, Sunday Guardian, June 2026','https://sundayguardianlive.com/trending/chennai-power-cut-on-june-18-2026-latest-news-check-full-list-of-affected-areas-outage-timings-complaint-numbers-power-restoration-more-209004/'],
['Ration shop helpline, National Food Security Portal','https://nfsa.gov.in/State/TN'],
['Councillors, Greater Chennai Corporation list, read 26 December 2026','https://chennaicorporation.gov.in/gcc/council/council-address/'],
['Ward fund and past spending, Corporation budget 2026-27','https://chennaicorporation.gov.in/gcc/Budget_2026-2027/Glance.pdf'],
['Local election timing, TN Verdict, December 2026','https://tnverdict.in/articles/tamil-nadu-local-body-election-date-2027'],
['Party of each ward winner in February 2022, Oneindia','https://www.oneindia.com/chennai-corporation-elections-26/'],
['Assembly seats in the Corporation area, Wikipedia','https://en.wikipedia.org/wiki/Administrative_divisions_of_Chennai'],
['MP record: T. R. Baalu, PRS','https://prsindia.org/mptrack/18th-lok-sabha/thalikkottai-rajuthevar-baalu'],
['MP record: Sasikanth Senthil, PRS','https://prsindia.org/mptrack/18-lok-sabha/sasikanth-senthil']
];
// MLA office mailboxes, all at tn.gov.in with "mla" in front
const EM={"alandur": "alandur", "ambattur": "ambattur", "annanagar": "annanagar", "chepauk": "chepauk", "rknagar": "radhakrishnannagar", "egmore": "egmore", "harbour": "harbour", "kolathur": "kolathur", "madhavaram": "madavaram", "maduravoyal": "maduravoyal", "mylapore": "mylapore", "perambur": "perambur", "royapuram": "royapuram", "saidapet": "saidapet", "sholinganallur": "shozhinganallur", "tnagar": "thiyagarayanagar", "tvknagar": "thiruvikanagar", "tvt": "tiruvottiyur", "thousand": "thousandlights", "velachery": "velachery", "villivakkam": "villivakkam", "virugambakkam": "virugambakkam"};
// MP mailboxes at Parliament
const PM={N:'drkalanidhi.v@mpls.sansad.in',C:'dmaran.office@mpls.sansad.in',S:'i.thamizhachi@mpls.sansad.in',P:'trbalu.1941@mpls.sansad.in',T:'s.kanth79@mpls.sansad.in'};
const G={garbage:'gcc',road:'gcc',flood:'gcc',light:'gcc',school:'gcc',clinic:'gcc',park:'gcc',dog:'gcc',sewage:'mw',water:'mw',power:'eb',bus:'mtc',ration:'cs',train:'sr'};
// complaint desk for each body: link, link name, how, information officer's office
const DK={
gcc:['https://gccservices.in/pgr',['Corporation complaint portal','மாநகராட்சி புகார் தளம்'],['Or call 1913, day or night. Add a photo if you can.','அல்லது 1913, எந்த நேரமும். முடிந்தால் புகைப்படம் சேர்க்கவும்.'],'Greater Chennai Corporation, Ripon Building, Chennai 600003'],
mw:['https://cmwssb.tn.gov.in/complaint-redressal',['Metrowater complaint page','குடிநீர் வாரிய புகார் பக்கம்'],['Or call 1916. Area offices also hold an open house on the second Saturday, 10am to 1pm.','அல்லது 1916. இரண்டாவது சனிக்கிழமை காலை 10 முதல் 1 வரை பகுதி அலுவலகங்களில் நேரில் சொல்லலாம்.'],'Chennai Metropolitan Water Supply and Sewerage Board, Chennai'],
eb:['',['',''],['Call Minnagam on 94987 94987 and read this out.','மின்னகம் 94987 94987ஐ அழைத்து இதைச் சொல்லுங்கள்.'],'TNPDCL, Chennai'],
mtc:['',['',''],['Call 149 and read this out. Note the bus number and time.','149ஐ அழைத்து இதைச் சொல்லுங்கள். பேருந்து எண்ணையும் நேரத்தையும் குறிக்கவும்.'],'Metropolitan Transport Corporation, Chennai'],
cs:['',['',''],['Call 1967 and read this out.','1967ஐ அழைத்து இதைச் சொல்லுங்கள்.'],'Civil Supplies and Consumer Protection Department, Chennai'],
sr:['',['',''],['Call 139 and read this out. Note the train and station.','139ஐ அழைத்து இதைச் சொல்லுங்கள். ரயிலையும் நிலையத்தையும் குறிக்கவும்.'],'Southern Railway, Chennai']};
const CM=['https://cmhelpline.tnega.org/portal/en/home',['CM helpline portal','முதல்வர் உதவி மையத் தளம்']],CP=['https://pgportal.gov.in',['Central grievance portal','மத்திய அரசு குறைதீர் தளம்']];
// How a complaint moves, from the anti-corruption agency's own FAQ. This page lists no cases, names or totals.
const HOW=[[['Someone reports it','ஒருவர் புகார் செய்கிறார்'],['With facts and evidence. The agency, DVAC, does not take anonymous complaints, but you can ask it to keep your identity secret.','உண்மைகளுடனும் ஆதாரத்துடனும். DVAC பெயர் இல்லாத புகார்களை ஏற்பதில்லை, ஆனால் அடையாளத்தை ரகசியமாக வைக்கக் கேட்கலாம்.']],
[['The agency checks it quietly','அமைப்பு ரகசியமாகச் சரிபார்க்கிறது'],['It registers a case only if the facts seem to support one.','உண்மைகள் ஆதரித்தால் மட்டுமே வழக்குப் பதிவு செய்யும்.']],
[['A case is registered and investigated','வழக்குப் பதிவு, விசாரணை'],['This record is called an FIR. It starts an investigation and proves nothing by itself. DVAC says investigations should finish within six months.','இந்தப் பதிவு FIR எனப்படும். இது விசாரணையின் தொடக்கம், எதையும் நிரூபிக்காது. விசாரணை ஆறு மாதத்தில் முடிய வேண்டும் என்று DVAC கூறுகிறது.']],
[['The evidence goes to court','ஆதாரம் நீதிமன்றத்துக்குச் செல்கிறது'],['The agency files a charge sheet. The accused can answer it.','அமைப்பு குற்றப்பத்திரிகை தாக்கல் செய்கிறது. குற்றம் சாட்டப்பட்டவர் பதில் அளிக்கலாம்.']],
[['A court decides','நீதிமன்றம் முடிவு செய்கிறது'],['Until then, the person is innocent in law.','அதுவரை சட்டப்படி அவர் நிரபராதி.']]];
// official pages to look things up: name, what it is, link
const LOOK=[
[['Anti-corruption agency announcements','லஞ்ச ஒழிப்புத் துறை அறிவிப்புகள்'],['Published by the agency. An arrest or a search is not a finding of guilt.','அமைப்பு வெளியிட்டவை. கைது அல்லது சோதனை குற்றம் நிரூபிக்கப்பட்டதாகாது.'],'https://www.dvac.tn.gov.in/Press_Release.html'],
[['Anti-corruption agency FIRs','லஞ்ச ஒழிப்புத் துறை FIR பதிவுகள்'],['An FIR starts an investigation. It is not a finding of guilt.','FIR விசாரணையின் தொடக்கம். குற்றம் நிரூபிக்கப்பட்டதாகாது.'],'https://www.dvac.tn.gov.in/FIR-Section.html'],
[['Court case status','நீதிமன்ற வழக்கு நிலை'],['Hearing dates and orders, from the courts.','விசாரணைத் தேதிகளும் உத்தரவுகளும், நீதிமன்றங்களிடமிருந்து.'],'https://services.ecourts.gov.in/'],
[['National audit reports on Tamil Nadu','தமிழ்நாடு குறித்த தேசியத் தணிக்கை அறிக்கைகள்'],['From the Comptroller and Auditor General.','இந்தியத் தலைமைக் கணக்குத் தணிக்கையாளரிடமிருந்து.'],'https://cag.gov.in/ag1/tamil-nadu/en/audit-report']
];
// where to take a bribe complaint: when, who, how, official page
const BODY=[
[['Someone in a state office, Metrowater, the electricity board or the Corporation asked for money','மாநில அலுவலகம், குடிநீர் வாரியம், மின்வாரியம் அல்லது மாநகராட்சியில் பணம் கேட்டார்கள்'],['DVAC, the anti-corruption agency','லஞ்ச ஒழிப்புத் துறை (DVAC)'],['WhatsApp 94981 80936, call 1064, or email dvac@nic.in','வாட்ஸ்அப் 94981 80936, அழைப்பு 1064, மின்னஞ்சல் dvac@nic.in'],'https://www.dvac.tn.gov.in/contactus.html'],
[['You have proof against a councillor, the Mayor or Corporation staff','கவுன்சிலர், மேயர் அல்லது மாநகராட்சி ஊழியருக்கு எதிராக ஆதாரம் உள்ளது'],['Local Bodies Ombudsman','உள்ளாட்சி முறைமன்ற நடுவர்'],['In writing, with proof, within five years: No 100, Anna Salai, Guindy, Chennai 600032','எழுத்து மூலம், ஆதாரத்துடன், ஐந்து ஆண்டுக்குள்: எண் 100, அண்ணா சாலை, கிண்டி, சென்னை 600032'],'https://www.tnlbo.tn.gov.in/functions_english.html'],
[['You have proof against a minister, an MLA or a state official','அமைச்சர், எம்.எல்.ஏ. அல்லது மாநில அதிகாரிக்கு எதிராக ஆதாரம் உள்ளது'],['Lokayukta','லோக் ஆயுக்தா'],['On its set form, in person or by post, within four years. A false complaint can bring prison.','அதன் படிவத்தில், நேரில் அல்லது தபாலில், நான்கு ஆண்டுக்குள். பொய்ப் புகாருக்குச் சிறைத் தண்டனை உண்டு.'],'https://tamilnadulokayukta.tn.gov.in/en/home']
];
