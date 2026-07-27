document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DOM ELEMENTLERİ ---
    const pinInput = document.getElementById('pin-input');
    const loginBtn = document.getElementById('login-btn');
    const errorMsg = document.getElementById('error-msg');
    const bootScreen = document.getElementById('boot-screen');
    const mainContent = document.getElementById('main-content');
    const loginContainer = document.querySelector('.login-container');
    const bgMusic = document.getElementById('bg-music');
    
    const sliderImg = document.getElementById('slider-img');
    const sliderText = document.getElementById('slider-text');
    const nextBtn = document.getElementById('next-btn');
    const finalPhase = document.getElementById('final-phase');
    const typeWriterElement = document.getElementById('typewriter-text');

    const TARGET_PIN = "09062026";
    let isFinalPhaseTriggered = false; // Çift tıklama kilidi
    let currentIndex = 1;
    let typeWriterInterval = null; 

    // --- 2. İÇERİK VERİTABANI ---
    // Görsel isimlerini ve kısa metinleri buraya gireceksin.
    const memoryData = {
        1: { img: "assets/1.jpg", text: "İlk kırılma noktası ilk sana yazışım hayattan hiçbir şey beklemediğim bir zaman küçük bir heyecan bir belkiler bir merak..." },
        2: { img: "assets/2.jpg", text: "...İlk başlarda konuşmamız nedense beni kendine çekiyordun tam da intihar etmeyi düşündüğüm gerçekten de son damlalarıma geldiğim zamanlardı neler düşündüğümü ve bunları yazarken de ellerimin deli gibi titrediğini bilmeni isterim beni büyülemiştin çok cana yakındın bana herkese böyle olmandan korkmaya başladım bir zaman sonra ama yine de kendimi tutamadım herşeyimi kenara koydum zaten hiçbir şeyim yoktu kendimi tamamen sana bıraktım gerçekten bir zaman sonra..." },
        3: { img: "assets/3.jpg", text: "...Belki çok erken tanışıp sevgili olduk ilk başlarda yalan söylemeyeceğim çok garip gelmişti bana bu kadar hızlı bağlanman ya da öyle davranıyordun bilmiyorum ama garip gelmesine rağmen kendimi senden çekip alamadım beni kendine bağladın kendimi her geçen gün seni daha çok sevmeye engelleyemedim ama sende bir gariplik vardı sende kendimi görüyordum ve bu korkutucuydu çünkü ben ölmek istiyordum madem ölmek istiyordun neden hayatıma girmek istedin zaten ölmek isteyen birinin hayatına neden ölmek isteyene biri girer ki demiştim ama ilk kırılmamız yasanmıştı bile benden gitmek istedin herşeyin gitmesini istedim senden kopmak istemedim nefes alabildiğim tek zaman seninle olan zamanlarımdı belki çok kısa bir süreydi bir kaç ay bile değildi ama ben kapılıp gitmiştim bile sana..." },
        4: { img: "assets/4.jpg", text: "...tam onu atlattık derken ikinci olayımız oldu tabii yine arada olan şeyler olsa da mesafe bizi ilk olaydan sonra aramıza giremez derken mesajlarımız görüldü beni engelledin :) gerçekten korkunctu ben ne yapacağımı bilemedim her yerden engellemiştin beni unut diyordun ben nefesim olmadan yaşayamazdım ki sen de bilmeden aa seninle vedalaşarak tamamen gitmeyi düşündüm ama bir ağlaman lavlara düşen bir damla göz yaşı gibi beni geri döndürdü vazgeçtim seni de vazgeçirdim belki hayatımız şuan bile çok yorucu olabilir belki gerçekten de mesafeler gerçekten de zor olabilir bazen bir internet bazen biten şarjlarımız bazen yitirdiğimiz mentallerimiz paramız gözyaşlarımız umutlarımız ama sen hayatımdayken ben bunların hiçbirini umursamayacağım bu bir doğum günü mesajı olmalıydı ama benim içime bunlar geldi o yüzden böyle yazıyorum üzgünüm biliyorsun ne kadar sağlam dursam da sevgilin biraz fazla duygusal olabiliyor hele de konu sen olunca o yüzdeeeeen DOĞUM GÜNÜN KUTLU OLSUN NİCE MUTLU BİZLİ SENELERE OLACAK SENİ ÇOK AMA ÇOK SEVİYORUM doğum günü kizi💜umarım hayatımız hiç ayrı olmaz" }
    };

    // --- 3. KİLİT EKRANI (BOOT) ---
    if (loginBtn) {
        loginBtn.addEventListener('click', verifyPin);
    }

    if (pinInput) {
        pinInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') verifyPin();
        });
    }

    function verifyPin() {
        const enteredPin = pinInput.value;

        if (enteredPin === TARGET_PIN) {
            errorMsg.classList.add('hidden');
            bootScreen.style.opacity = '0';
            
            // Müzik başlatma
            if (bgMusic) {
                bgMusic.volume = 0.5;
                bgMusic.play().catch(e => console.log("Ses politikası engeli:", e));
            }
            
            // Ana ekrana geçiş
            setTimeout(() => {
                bootScreen.classList.add('hidden');
                mainContent.classList.remove('hidden');
                document.body.style.overflow = 'auto'; 
                loadCurrentData(); // Sistemi 1. veriyle başlat
            }, 1000);
            
        } else {
            // Hatalı şifre titreşimi
            errorMsg.classList.remove('hidden');
            loginContainer.classList.add('shake');
            pinInput.value = ''; 
            setTimeout(() => loginContainer.classList.remove('shake'), 400);
        }
    }

    // --- 4. LİNEER AKIŞ (SLIDER) ---
    function loadCurrentData() {
        if (sliderImg && sliderText && memoryData[currentIndex]) {
            sliderImg.src = memoryData[currentIndex].img;
            sliderText.textContent = memoryData[currentIndex].text;
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            // Devre kilitliyse hiçbir işlem yapma
            if (isFinalPhaseTriggered) return; 

            currentIndex++; 

            if (currentIndex <= 4) {
                loadCurrentData();
            } else {
                // Sınır aşıldığında sistemi kilitle ve final fazına geç
                isFinalPhaseTriggered = true; 
                nextBtn.disabled = true; 
                
                mainContent.classList.add('hidden');
                
                if (finalPhase) {
                    finalPhase.classList.remove('hidden');
                    if(typeWriterElement) typeWriterElement.textContent = ""; // Ekranı temizle
                    setTimeout(startTypeWriter, 1000);
                }
            }
        });
    }

    // --- 5. FİNAL FAZI (DAKTİLO) ---
    // UZUN FİNAL METNİNİ BURAYA YAZ (Tırnak işaretlerine dikkat ederek)
    const finalMessage = "Merhaba bebeğimaşkımgüzelimaşktanem ben evet sevgilin diğer kısımlarda o kadar içimi döktüm ki buraya tam olarak ne yazacağımı bilmiyorum gerçekten de ama tabii ki içim her zaman sana dopdolu o yüzden bir yerden başlamak lazım herşeyden önce bu bir doğum günü mesajı olduğu içiinnn DOĞUM GÜNÜN KUTLU OLSUN ELİFİMMM elftylamyeverything 💜NİCE MUTLU HEP HER DOĞUM GÜNÜN DOĞUM GÜNÜM BERABER OLSUN İNŞALLAH BÜTÜN ÖMRÜM SEN OL İSTİYORUM çok üzgünüm çok da özür dilerim aslında yanına gelmeyi çok isterdim ve sana doğum günü hediyesi olarak kar küresi almıstım ama onu gönderemiyorum ailenden dolayı ya da gelemiyorum aslında herşeyimi veririm doğum gününde yanında olmak için gerçekten tekrardan çok özür dilerim ben ama eylülde geldiğimde fiziksel olarak hediyen hazırr tabiki bende öyleee o yüzden elimden ne gelir derken böyle bir site yapmayı düşündüm umarım hoşuna gider fotoğraflarımız olsaydı onları koyardım ilk başa ama onlar da olursa cok daha guzel bir site yaparım bize hiiiçç önemli değil simdiii iyiki doğmussun iyi ki hayatım oldun belki eskiden hiç doğmamayı bile dilemişsindir çünkü sende benim gibi eskiden hayattan zevk alan biri değildin bilişyorum ama senin hayatını kendimle güzelleştirmeye geldim çünkü sen bana herşeyimi verdin bir yaşama sebebi neden yaşamam gerektiğini gösterdin (senden bahesiyoruım sapssallll minik filim) o yüzden ben de her salisemi sana ayırmak istiyorum her zamanım senin olsun istiyorum lütfen benden asla gitmeyi düşünme gerçekten seni çok ama çok seviyorum çok da kıskanıyorum herşeyden kıyafetlerin dahil kaldığın ev aldığın nefes bunu uzuuun uzunn da yazarım ama doğum günü mesajında da darlamak istemiyorum.";
    let charIndex = 0;

    function startTypeWriter() {
        if (charIndex < finalMessage.length && typeWriterElement) {
            typeWriterElement.textContent += finalMessage.charAt(charIndex);
            charIndex++;
            typeWriterInterval = setTimeout(startTypeWriter, 40); 
        } else if (typeWriterElement) {
            typeWriterElement.style.borderRight = "none"; // Yazı bitince imleci kaldır
        }
    }
});