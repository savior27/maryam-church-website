/**
 * Parish News & Announcements Data
 * =================================
 * News and announcements with English, Amharic, and Afaan Oromo localizations.
 */

import churchBuildingPhoto from '../images/photo_2026-10-24_21-55-15.jpg';

const NEWS_IMAGES = {
  feast: churchBuildingPhoto,
  prayer: 'https://images.unsplash.com/photo-1548407260-da850faa41e8?w=800',
  youth: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800',
  charity: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800',
};

export const news = [
  {
    id: 'sample-news-1',
    title: 'Solemn Feast Day Celebration and Divine Liturgy',
    titleAmharic: 'የታላቁ ዓመታዊ የንግሥ በዓልና የቅዱስ ቅዳሴ ጥሪ',
    titleOromo: 'Kabaja Ayyaana Waggaa fi Waamicha Qiddaasee Qulqulluu',
    excerpt: 'Join our parish community this coming Sunday for a solemn feast day commemoration, special choir hymns, and fellowship reception.',
    excerptAmharic: 'የፊታችን እሁድ በሚከበረው ታላቅ የንግሥ በዓል፣ ልዩ ያሬዳዊ የሰንበት ት/ቤት ዝማሬ እና የመንፈሳዊ ማዕድ ላይ አብረውን እንዲሳተፉ በደስታ ተጋብዘዋል።',
    excerptOromo: 'Dilbata dhufu kabaja ayyaanaa guddaa, faaruu addaa mana barumsa sanbataa fi waliin nyaata jaalalaa irratti akka hirmaattan kabajaan isin affeerra.',
    content: 'We invite all parishioners, families, and honored guests to gather for our upcoming feast day celebration. The morning begins with solemn Matins prayers followed by the Divine Liturgy (Holy Qurbana) officiated by the parish clergy. Following the liturgical service, our Sunday School choir will present sacred Ge\'ez and Amharic hymns (Mezmur), culminating in an agape fellowship gathering in the parish hall. All community members are encouraged to attend and share in the spiritual blessings of this revered occasion.',
    contentAmharic: 'የደብራችን ምዕመናን፣ ምዕመናት፣ ወጣቶችና መላው የክርስቲያን ወገኖች በመጪው የንግሥ በዓል ላይ እንዲሳተፉ ጥሪያችንን እናቀርባለን። መርሃ ግብሩ በማለዳው የኪዳንና የማኅሌት ጸሎት ተጀምሮ በካህናቱ ቡራኬ በታላቁ ቅዱስ ቅዳሴ ይቀጥላል። ከቅዳሴው ፍጻሜ በኋላ የሰንበት ትምህርት ቤት ወጣቶች ያሬዳዊ ዝማሬዎችን ያቀርባሉ፤ በመቀጠልም የጋራ የመንፈሳዊ ፍቅር ማዕድ (አጋፔ) በደብሩ አዳራሽ ይደረጋል። ሁላችሁም በበረከቱ ተሳታፊ እንድትሆኑ እናሳስባለን።',
    contentOromo: 'Miseensonni dabrii keenyaa, maatiiwwan fi keessummoonni kabajamoo hundi kabaja ayyaanaa dhufu irratti akka argamtan waamicha keenya isiniif dhiyeessina. Sagantichi ganama kadhannaa Kidaanii fi Maahileetiin jalqabee Qiddaasee Qulqulluu lubootaan gaggeeffamuun itti fufa. Xumura qiddaasee boodas gareen faarfannaa mana barumsa sanbataa faaruu qulqulluu ni dhiyeessu; itti aansuunis walga’iin jaalalaa ni gaggeeffama.',
    date: '2025-05-18',
    category: 'Event',
    categoryAmharic: 'ክብረ በዓል',
    categoryOromo: 'Qophii',
    image: NEWS_IMAGES.feast,
    featured: true,
  },
  {
    id: 'sample-news-2',
    title: 'Community Prayer Service and Fasting Season Preparation',
    titleAmharic: 'የጋራ የጾምና የጸሎት ጉባኤ እንዲሁም የንስሐ መርሃ ግብር',
    titleOromo: 'Sagantaa Kadhannaa Hawaasaa fi Qophii Yeroo Soomaa',
    excerpt: 'The parish council announces extended evening prayer schedules and spiritual counseling opportunities throughout the fasting period.',
    excerptAmharic: 'በቅዱስ ጾም ወቅት የተዘጋጀ የተራዘመ የምሽት የዋዜማ ጸሎትና የካህናት የንስሐ አባቶች ምክር አገልግሎት መርሃ ግብር ይፋ ተደረገ።',
    excerptOromo: 'Yeroo soomaa keessatti sagantaan kadhannaa galgalaa fi tajaajilli gorsa abbootii lubootaa qophaa’uun isaa beeksifameera.',
    content: 'In preparation for the sacred fasting period, our church leadership has established an updated evening prayer and meditation schedule. Daily Wazema prayers will be held every evening, followed by short homilies on repentance, prayer life, and traditional spiritual discipline. Priests will be available before and after the services for confession (Niseha) and spiritual guidance. Parishioners are encouraged to embrace this season with sincere hearts and loving charity.',
    contentAmharic: 'የደብራችን ሰበካ ጉባኤ ለተቀደሰው የጾም ወቅት የተሟላ የጸሎት መርሃ ግብር አዘጋጅቷል። በየቀኑ ምሽት የዋዜማ ጸሎት የሚካሄድ ሲሆን ስለ ንስሐ፣ ስለ ጸሎትና ስለ መንፈሳዊ ተጋድሎ አጫጭር ትምህርቶች ይሰጣሉ። ካህናት አባቶች ከጸሎት በፊትና በኋላ ለንስሐ አባትነትና ለምክር ዝግጁ ሆነው ይጠብቃሉ። ምዕመናን ይህንን የተቀደሰ ወቅት በጾም፣ በጸሎትና በምጽዋት እንዲያሳልፉ እናሳስባለን።',
    contentOromo: 'Bulchiinsi dabrii keenyaa yeroo sooma qulqulluu kanaaf sagantaa kadhannaa galgalaa haaraa qopheesseera. Guyyaa hunda galgala kadhannaan Waazeemaa ni gaggeeffama; akkasumas waa’ee gaabbii, kadhannaa fi jireenya hafuuraa irratti barnoonni gabaabaan ni kennama. Abboonni luboonnis tajaajila gaabbii fi gorsa hafuuraaf qophiidha.',
    date: '2025-05-12',
    category: 'Announcement',
    categoryAmharic: 'ማስታወቂያ',
    categoryOromo: 'Beeksisa',
    image: NEWS_IMAGES.prayer,
    featured: false,
  },
  {
    id: 'sample-news-3',
    title: 'Sunday School and Youth Ministry Enrollment Now Open',
    titleAmharic: 'የሰንበት ትምህርት ቤትና የወጣቶች ክፍል ምዝገባ ተጀመረ',
    titleOromo: 'Galmeen Mana Barumsa Sanbataa fi Tajaajila Dargaggootaa Banameera',
    excerpt: 'Enrollment is open for the upcoming term of Orthodox Christian instruction, hymnography (Zema), and biblical studies for youth.',
    excerptAmharic: 'ለአዲሱ የትምህርት ዘመን የሕፃናትና የወጣቶች የኦርቶዶክስ ተዋሕዶ እምነት፣ ያሬዳዊ ዜማና የመጽሐፍ ቅዱስ ትምህርት ምዝገባ ተጀመረ።',
    excerptOromo: 'Bara barumsaa haaraaf galmeen barnoota amantaa Ortodoksii, faaruu (Zeemaa) fi qo’annoo Macaafa Qulqulluu ijoollee fi dargaggootaaf banameera.',
    content: 'The Parish Sunday School department invites families to enroll children and youth for the upcoming instructional term. The curriculum covers Ethiopian Orthodox Christian dogma, Holy Scripture, Church history, traditional hymnography (Zema), and moral values. Classes are structured for multiple age groups, from early childhood to young adults. Registrations can be completed after Sunday Liturgy with the education committee or through the church administrative office.',
    contentAmharic: 'የደብራችን ሰንበት ትምህርት ቤት ለቀጣዩ የትምህርት ዘመን ምዝገባ መጀመሩን ያበስራል። ትምህርቱ የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ትምህርተ ሃይማኖት፣ መጽሐፍ ቅዱስ፣ የቤተ ክርስቲያን ታሪክ፣ ያሬዳዊ ዜማና ክርስቲያናዊ ሥነ ምግባርን ያካትታል። ትምህርቱ ከሕፃናት እስከ ወጣቶች በዕድሜ እርከን ተከፍሎ ይሰጣል። ምዝገባውን ከእሁድ ቅዳሴ በኋላ በሰንበት ት/ቤት ጽሕፈት ቤት መፈጸም ይቻላል።',
    contentOromo: 'Kutaan Mana Barumsa Sanbataa dabrii keenyaa maatiiwwan ijoollee fi dargaggoota isaanii akka galmeessan affeera. Barnoonni kun barnoota amantaa Ortodoksii Tawaahidoo, Macaafa Qulqulluu, seenaa mana kiristaanaa, faaruu fi naamusa kiristaanummaa ni hammata. Galmeen Dilbata Qiddaasee booda waajjira barumsa sanbataatti ni raawwatama.',
    date: '2025-05-05',
    category: 'Community',
    categoryAmharic: 'ማኅበረሰብ',
    categoryOromo: 'Hawaasa',
    image: NEWS_IMAGES.youth,
    featured: false,
  },
  {
    id: 'sample-news-4',
    title: 'Spiritual Reflection on Christian Charity and Benevolence',
    titleAmharic: 'ስለ ክርስቲያናዊ ምጽዋትና የበጎ አድራጎት መንፈሳዊ አስተምህሮ',
    titleOromo: 'Gorsa Hafuuraa Waa’ee Arjummaa fi Gargaarsa Kiristaanummaa',
    excerpt: 'A reminder of our shared Christian calling to extend compassionate support, visitation, and benevolence to those in need.',
    excerptAmharic: 'አቅመ ደካሞችን፣ ሕሙማንንና የተቸገሩትን በመርዳት ወንጌልን በተግባር እንድንገልጽ የቀረበ የወርሃዊ በጎ አድራጎት ማሳሰቢያ።',
    excerptOromo: 'Dhukkubsattoota, maanguddootaa fi harka qalleeyyii gargaaruun jaalala Kiristoos hojiin mul’isuuf yaadachiisa ji’aa.',
    content: 'As members of the One, Holy, Catholic, and Apostolic Church, we are called to embody the living love of Christ through active works of compassion and charity. The parish benevolence committee shares this month\'s reflection emphasizing the spiritual importance of almsgiving and visiting the elderly and sick. Parish members interested in contributing food, supplies, or volunteer time to support local outreach initiatives are warmly invited to contact the committee.',
    contentAmharic: 'የአንዲት ቅድስት ቤተ ክርስቲያን አካላት እንደመሆናችን መጠን የክርስቶስን ፍቅር በጎ አድራጎትና ምጽዋትን በተግባር በማዋል የመግለጽ ኃላፊነት አለብን። የደብሩ የበጎ አድራጎት ክፍል አረጋውያንንና ሕሙማንን መጎብኘት እንዲሁም የተቸገሩ ወገኖችን መርዳት መንፈሳዊ ጥቅሙ የጎላ መሆኑን ያስገነዝባል። በምግብ፣ በቁሳቁስና በጉልበት ለመደገፍ የምትፈልጉ ምዕመናን ክፍሉን እንድታነጋግሩ ጥሪያችንን እናቀርባለን።',
    contentOromo: 'Akka miseensota Mana Kiristaanaa Qulqulleettii tokkotti jaalala Kiristoos hojii gaarii fi arjummaan agarsiisuuf waamamneerra. Koreen gargaarsa hawaasaa dabrii keenyaa maanguddoota, dhukkubsattootaa fi harka qalleeyyii gaafachuu fi gargaaruun bu’aa hafuuraa guddaa akka qabu yaadachiisa.',
    date: '2025-04-28',
    category: 'Spiritual',
    categoryAmharic: 'መንፈሳዊ',
    categoryOromo: 'Hafuuraa',
    image: NEWS_IMAGES.charity,
    featured: false,
  },
];

export default news;

