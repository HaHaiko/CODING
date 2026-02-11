#include <iostream>
using namespace std;

void lanjutanMenghancurkan()

{

  cout << "\n\nSuatu hari, kerajaanmu diserbu oleh sekelompok orang.\nTernyata kerajaanmu diserang oleh sang ksatria dan 3 temannya.\nSang ksatria masuk ke ruang tahta dan dia menunjukan pedangnya kepadamu dengan tatapan tajam.\nApa yang akan kamu lakukan? \n\n";

  cout << "1. Menyuruh bawahanmu untuk membunuh sang ksatria. \n";

  cout << "2. Menyerang ksatria dan kawan-kawannya. \n";

  cout << "3. Membuat pakta perdamaian. \n";

  cout << "Jawab (1,2,3) : ";

  int jawab;

  cin >> jawab;

  bool bawahan = jawab == 1;

  bool menyerang = jawab == 2;

  bool damai = jawab == 3;

  if (bawahan) {

    cout << "Kesalahan besar.\nKsatria dan kawan-kawannya membunuh bawahanmu, "
            "sekarang hanya ada kamu sendirian di ruanganmu\nMendapatkan "
            "ending 'Beaten up'!!";
  }

  else if (menyerang) {

    cout << "Kau menyerang sang Ksatria dan berhasil membunuh 2 kawannya. Kau "
            "pun menyuruh 2 bawahanmu untuk mengeroyok mereka karena kelompok "
            "ksatria sudah kalah jumlah.\nKsatria dan kawan-kawannya pun mati. "
            "\nMendapatkan ending 'I always win'!!";
  }

  else if (damai) {

    cout << "Karena pengap, ksatria itu membuka helmnya.\nKau terkejut kerana "
            "sang ksatria adalah waifu favorit kamu saat masih berada di "
            "bumi!\nKarena tidak tega membunuhnya, kamu pun menyerah dan "
            "menikahinya.\nRas iblis dan manusia pun damai.\nMendapatkan "
            "ending 'Love brings peace'!!";
  }
  else{
    cout << "Pilih tuh yg bener ah lu mah";
  }
}

void lanjutanMembantu()

{

  cout << "\n\nManusia lama kelamaan menjadi lebih tamak, bahkan beberapa menjadi satanis.\nMereka pun menginginkan kekuatanmu.\nMereka memanggil sebuah iblis kuno yang sangat kuat untuk membunuhmu.\nApa yang akan kamu lakukan? \n\n";

  cout << "1. Bertarung dengan iblis tersebut. \n";

  cout << "2. Bersembunyi dari iblis tersebut. \n";

  cout << "3. Berperang dengan iblis tersebut dengan tentara suci yang kamu buat secara diam-diam. \n";

  cout << "Jawab (1,2,3) : ";

  int jawab;

  cin >> jawab;

  bool bertarung = jawab == 1;

  bool sembunyi = jawab == 2;

  bool perang = jawab == 3;

  if (bertarung) {

    cout << "Kamu pun bertarung dengan iblis itu.\nTernyata iblis itulah yang membunuh dewa yang memberikan kekuatannya kepadamu.\nIblis itu pun kabur tapi kamu terluka parah.\nDengan badan yang sekarat, kamu pergi ke ujung dunia untuk memanggil orang lain dari bumi dan memberikan kekuatanmu padanya.\nSiapa tahu dia bisa membalaskan dendam-mu.\n\nMendapatkan ending 'Paradox'!!";
  }

  else if (sembunyi) {

    cout << "Karena takut, kamu pun bersembunyi dari iblis tersebut.\n Kamu pergi ke ujung dunia dan bersembunyi disana.\nNamun iblis itu menemukanmu dan membunuhmu.\nKamu pun mati.\n\nMendapatkan ending 'Dead idiot god'!!";;
  }

  else if (perang) {

    cout << "Kamu memanggil sebuah tentara suci yang kamu buat secara diam-diam. Mereka mengeroyok iblis tersebut dan membunuhnya.\nKarena trauma akan kejadian ini, kamu pun memusnahkan ras manusia di dunia ini.\n\nMendapatkan ending 'You forced me to to this'!!";
  }
  else {
    cout << "Pilih tuh yg bener ah lu mah";
  }
}

void game()

{

  cout << "Suatu hari saya berangkat ke sekolah \n"
       << "Di tengah jalan saya ketabrak truk dan mati \n"
       << "Bangun-bangun saya bertemu dengan dewa yang sekarat \n"
       << "Dewa yang sekarat memberiku kekuatannya \n"
       << "Dewa itu pun mati dan saya di transportasi ke dunia lain \n"
       << "Apa yang akan kau lakukan di dunia lain dengan kekuatan barumu ini? "
          "\n\n";

  cout << "Jawab (1,2,3) : \n"
       << "1. Menghancurkan semuanya. Hanya yang paling kuat berkuasa disini \n"
       << "2. Menggunakan kekuatanmu untuk membantu manusia di dunia ini \n"
       << "3. Menggantikan dewa yang sekarat sebagai dewa yang baru dan buat "
          "agamamu sendiri \n";

  int jawab;

  cin >> jawab;

  bool menghancurkan = jawab == 1;

  bool membantu = jawab == 2;

  bool sesat = jawab == 3;

  if (menghancurkan)

  {

    cout << "Anda di cap sebagai raja iblis,\n"
         <<

        "Setelah bosan menghancurkan dunia, anda menetap di sebuah kastil "
        "kuno. \nKamu selamanya diburu oleh sang ksatria.\n"
         << "Mendapatkan title 'Demon King'!!";
    lanjutanMenghancurkan();
  }

  else if (membantu)

  {

    cout << "Anda membantu semua manusia di dunia ini sebaik mungkin \n "
         <<

        "Mereka lama kelamaan menjadi malas dan egois sehingga banyak terjadi "
        "tindakan kriminal \n"
         <<

        "Mendapatkan title 'Idiot God'!!";
    lanjutanMembantu();
  }

 else if (sesat)

  {

    cout << "Kamu menyebar firman dan aturan berdasarkan moral yang kau anggap "
            "benar \n"
         <<

        "Orang-orang menyaksikan mujizat yang kau lakukan dan tak lama "
        "kemudian kamu dianggap sebagai Tuhan. \n"
         <<

        "Mendapatkan title 'God Complex'!!";
  } 
  else{
  cout << "Prik kamu yah";
  }
}

int main() {

  string ulang = "y";

  while (true) {

    if (ulang == "y")

      game();

    cout << "\n\nGame telah selesai. Pencet Y untuk ulang kembali.";

    cin >> ulang;

    if (ulang != "y")

      break;
  }
}