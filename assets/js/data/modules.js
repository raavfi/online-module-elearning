/* ============================================
   MODULES.JS - Data modul pembelajaran Kimia
   Edit data materi dan quiz di sini
   ============================================ */

export const modules = [
    // Modul 1: About this Page (single, no submodules)
    {
        id: 1,
        title: "About This Page",
        description: "Mengenal Website E-Learning",
        locked: false,
        noQuiz: true,
        content: `
            <h2>Welcome to E-Learning Platform!</h2>
            <p>Welcome to the <strong>Chemistry E-Learning Platform</strong>. This platform is designed to help you learn chemistry materials interactively and enjoyable.</p>
            
            <h3>About This Platform</h3>
            <p>In this platform, you will find:</p>
            <ul>
                <li>Well-structured chemistry learning materials</li>
                <li>Learning videos from various sources</li>
                <li>Interactive quizzes to test your understanding</li>
                <li>Your learning progress tracking</li>
            </ul>
            
            <h3>How to Use This Platform</h3>
            <ol>
                <li><strong>Select Module</strong> - Click on available modules on the left sidebar</li>
                <li><strong>Study the Materials</strong> - Read the materials and watch provided videos</li>
                <li><strong>Complete the Quiz</strong> - Answer questions to test your understanding</li>
                <li><strong>Move to Next Material</strong> - Use navigation buttons below</li>
            </ol>
            
            <h3>Effective Learning Tips</h3>
            <ul>
                <li>Read materials carefully before taking quizzes</li>
                <li>Take notes of important points from each material</li>
                <li>Watch learning videos for better understanding</li>
                <li>Don't hesitate to review materials if still unclear</li>
            </ul>
            
            <p style="margin-top: 2rem; padding: 1rem; background: #eef2e6; border-radius: 10px; border-left: 4px solid #8fbc8f;">
                <strong><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Note:</strong> Each quiz has a minimum passing score. Make sure you understand the materials before taking the quiz.
            </p>
        `,
        subModules: []
    },

    // Modul 2: Pendahuluan (single, no submodules)
    {
        id: 2,
        title: "Pendahuluan",
        description: "Mengenal Apa itu Minyak Jelantah",
        locked: false,
        noQuiz: true,
        content: `
            <h2>A. Apa itu Minyak Jelantah</h2>
            <p> Pernahkah kamu melihat minyak goreng yang sudah digunakan berkali-kali untuk menggoreng makanan? 
                Minyak tersebut biasanya berubah warna menjadi lebih gelap dan terkadang memiliki bau yang berbeda dari minyak goreng yang baru. 
                Minyak goreng bekas inilah yang sering disebut dengan <b>Minyak Jelantah</b>.
            </p>
            
            <p> Minyak jelantah adalah minyak goreng bekas yang telah digunakan untuk mengolah makanan, baik di rumah tangga maupun usaha kuliner. 
                Selama digunakan berulang kali, minyak dapat mengalami perubahan warna, bau, dan kualitas akibat pemanasan serta kontak dengan udara dan air dari bahan makanan.
            </p>

            <p> Secara kimia, minyak goreng umumnya terdiri atas Trigliserida, yaitu senyawa yang terbentuk dari gliserol dan asam lemak. 
                Pemanasan berulang dapat memicu reaksi kimia yang mengubah komposisi minyak. Oleh karena itu, minyak jelantah tidak memiliki kualitas yang sama dengan minyak goreng baru.
            </p>

            <h3>B.	Dari Mana Minyak Jelantah Berasal?</h2>
            <p>Minyak jelantah berasal dari berbagai kegiatan memasak, seperti:</p>
            <ul>
                <li>Rumah tangga.</li>
                <li>Pedagang gorengan dan warung makan.</li>
                <li>Restoran dan industri makanan.</li>
            </ul>
            
            <h2>C.	Mengapa Minyak Jelantah Disebut Limbah?</h2>
            <p> Minyak jelantah disebut limbah karena sudah tidak digunakan sesuai fungsi awalnya. 
                Namun, minyak ini masih berpotensi dimanfaatkan menjadi produk lain, seperti sabun dan biodiesel, melalui proses pengolahan yang tepat.
            </p>
            
            <h2>D.	Mengapa Menjadi Masalah Lingkungan?</h2>
            <p> Pembuangan minyak jelantah sembarangan dapat menimbulkan masalah lingkungan karena: </p>
            
            <ol>
                <li>Mencemari air, sehingga berpotensi mengganggu organisme perairan.</li>
                <li>Menyumbat saluran air, akibat penumpukan minyak.</li>
                <li>Mengganggu kondisi tanah jika dibuang secara langsung dan berulang.</li>
            </ol>

            <p> Minyak jelantah yang tidak dikelola dengan baik dapat menurunkan kualitas lingkungan dan menambah beban pengelolaan limbah. 
                Oleh karena itu, minyak jelantah sebaiknya tidak dibuang langsung ke wastafel, selokan, atau tanah, tetapi dikumpulkan dalam wadah tertutup untuk disalurkan kepada pengelola yang tepat.
            </p>

            <h2>E.	Fakta Menarik dari Minyak Jelantah</h2>

            <ol>
                <li><strong>Mengalami perubahan kimia.</strong>
                    <p> Pemanasan berulang dapat mengubah komposisi dan kualitas minyak, meskipun perubahannya tidak selalu terlihat dari warna.</p> </li>
                <li><strong>Bisa menjadi sabun.</strong>
                    <p> Minyak jelantah dapat dimanfaatkan sebagai bahan baku sabun melalui reaksi kimia yang disebut saponifikasi.</p>
                </li>
                <li><strong>Bisa menjadi biodiesel.</strong>
                    <p> Melalui proses pengolahan tertentu, minyak jelantah dapat diubah menjadi bahan bakar alternatif.</p>
                </li>
            </ol>
            
            <p style="margin-top: 2rem; padding: 1rem; background: #eef2e6; border-radius: 10px; border-left: 4px solid #8fbc8f;">
                <strong>Tahukah Kamu?</strong>
                Minyak jelantah dapat menjadi contoh nyata penerapan ilmu kimia dalam kehidupan sehari-hari. 
                Melalui pemahaman sifat minyak dan proses pengolahannya, kita dapat mempelajari cara mengurangi limbah sekaligus menjaga lingkungan.
            </p>
        `,
        subModules: []
    },
    // MATERI 1
    {
        id: 3,
        title: "Chemistry Corner",
        description: "Minyak Jelantah",
        locked: false,
        subModules: [
            {
                id: 1,
                title: "Minyak dan Lemak ",
                content: `
                    <h2>A. Pengertian Minyak dan Lemak</h2>
                    <p> 
                        Hai chemist! Pernahkah kamu memperhatikan minyak goreng dan mentega?
                        Minyak goreng biasanya berbentuk cair, sedangkan mentega itu cenderung padat atau semipadat pada suhu ruang. 
                        Nah, keduanya itu termasuk kelompok senyawa yang disebut <strong> Lipid</strong>.
                    </p>
                    <p> 
                        Minyak dan lemak itu merupakan zat yang tidak mudah bercampur dengan air. Kenapa? Karena minyak dan lemak itu memiliki sifat nonpolar, 
                        sedangkan air bersifat polar. Perbedaan sifat ini membuat keduanya sulit berinteraksi dan bercampur secara merata.
                    </p>
                    <p> 
                        Okey lanjut. Jadi, secara kimia itu minyak dan lemak sebagian besar turunan atas trigliserida, yaitu senyawa yang terbentuk dari satu molekul gliserol dan tiga molekul asam lemak. 
                        Perbedaan sifat minyak dan lemak dipengaruhi oleh jenis serta susunan asam lemak penyusunnya.
                    </p>  

                    <h2>B. Mengenal Struktur Trigliserida</h2>
                    <img src="assets/media/Struktur Trigliserida.jpg" alt="Struktur Trigliserida">
                    <p>
                        Gambar itu adalah struktur dari Trigliserida.
                        <br>
                        Apa itu Trigliserida? Trigliserida merupakan senyawa yang terbentuk ketika satu molekul gliserol berikatan dengan tiga molekul 
                        asam lemak melalui reaksi pembentukan ikatan ester. Trigliserida sendiri merupakan komponen utama dari penyusun minyak dan lemak.
                    </p>
                    <ul>
                        <li><strong>Gliserol</strong>
                            <p> Bagian yang menjadi kerangka utama tempat tiga asam lemak terikat. </p>    
                        </li>
                        <li><strong>Asam Lemak</strong>
                            <p> Rantai atom karbon dan hidrogen yang memiliki gugus karboksil. </p>    
                        </li>
                        <li><strong>Ikaltan Ester</strong>
                            <p> Ikatan yang menghubungkan gliserol dengan asam lemak. </p>    
                        </li>
                    </ul>
                    <p>
                        Oke chemist! Coba bayangkan, gliserol itu sebuah penghubung yang memiliki tiga tempat untuk mengikat asam lemak. 
                        Nah, ketiga asam lemak tersebut dapat memiliki panjang rantai dan jenis ikatan yang berbeda. Jadi, perbedaan inilah 
                        yang menentukan sifat minyak atau lemak.
                    </p>
                        

                    <h2>C. Apa itu Asam Lemak?</h2>
                    <p>Asam lemak adalah salah satu penyusun minyak dan lemak. Senyawa ini memiliki rantai karbon dan hidrogen serta gugus karboksil (-COOH).</p>
                    <p>Berdasarkan jenis ikatan antaratom karbonnya, asam lemak dibedakan menjadi dua jenis. Apa aja sih?</p>
                    <ol>
                        <li><strong>Asam lemak jenuh</strong>
                            <p> Asam ini tidak memiliki ikatan rangkap antara atom karbon. Jadi, rantainya cenderung lurus sehingga dapat tersusun rapat. 
                                Biasanya banyak ditemukan pada lemak hewani dan juga mentega
                            </p>
                        </li>
                        <li><strong>Asam lemak tak jenuh</strong>
                            <p> Asam lemak ini memiliki satu atau lebih ikatan rangkap antara atom karbon. Jadi, ikatan rangkap tertentu membuat rantainya itu membengkok, 
                                sehingga sulit tersusun rapat. Biasanya jenis ini banyak ditemukan pada minyak nabati. Contohnya minyak kelapa sawit dan minyak kedelai.
                            </p>
                        </li>
                    </ol>
                    <p>
                        Komposisi asam lemak memengaruhi sifat minyak dan lemak, termasuk titik leleh dan kestabilannya terhadap pemanasan.
                    </p>
                    
                    <h2>D. Apa sih perbedaan Minyak dan Lemak?</h2>
                    <p>
                        Meskipun sama-sama tersusun atas trigliserida, minyak dan lemak ini memiliki beberapa perbedaan.
                    </p>
                    <p> 
                        Coba perhatikan label berikut:
                    </p>
                    <table style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 1rem 0; border: 1px solid #cccccc; border-radius: 10px; overflow: hidden;">
                        <thead>
                            <tr style="background-color: #8fbc8f; color: white;">
                                <th style="padding: 12px; border-bottom: 1px solid #cccccc; border-right: 1px solid #a3cca3; text-align: center;">Aspek</th>
                                <th style="padding: 12px; border-bottom: 1px solid #cccccc; border-right: 1px solid #a3cca3; text-align: center;">Minyak</th>
                                <th style="padding: 12px; border-bottom: 1px solid #cccccc; text-align: center;">Lemak</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Wujud pada suhu ruang</td>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Cair</td>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc;">Padat / Semipadat</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Titik leleh</td>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Umumnya lebih rendah</td>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc;">Umumnya lebih tinggi</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Komposisi asam lemak</td>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Cenderung lebih banyak asam lemak tak jenuh</td>
                                <td style="padding: 10px; border-bottom: 1px solid #cccccc;">Cenderung lebih banyak asam lemak jenuh</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px; border-right: 1px solid #cccccc;">Contoh</td>
                                <td style="padding: 10px; border-right: 1px solid #cccccc;">Minyak goreng, minyak kedelai</td>
                                <td style="padding: 10px;">Mentega, lemak hewani</td>
                            </tr>
                        </tbody>
                    </table>

                    <p> 
                        Perbedaan tersebut tidak bersifat mutlak. Kenapa? Karena sifat minyak dan lemak bergantung pada jenis serta komposisi asam lemak penyusunnya.
                    </p>

                    <h3>Hubungan dengan Minyak Jelantah</h3>
                    <p>
                        Minyak goreng yang digunakan berulang kali dapat mengalami oksidasi dan juga perubahan kimia akibat pemanasan. Perubahan ini akan memengaruhi kualitas minyak sehingga pengelolaannya perlu diperhatikan. 
                        Pemahaman tentang trigliserida dan asam lemak ini menjadi dasar untuk mempelajari perubahan kimia pada minyak jelantah.
                    </p>

                    <p style="margin-top: 2rem; padding: 1rem; background: #eef2e6; border-radius: 10px; border-left: 4px solid #8fbc8f;">
                        <strong>Tahukah Kamu?</strong>
                        Minyak goreng yang terlihat jernih belum tentu memiliki kualitas yang baik. 
                        Perubahan kimia akibat pemanasan berulang tidak selalu dapat diketahui hanya dari warna dan bau dari minyak tersebut.
                    </p>
                `,
                quiz: {
                    questions: [
                        {
                            id: 1,
                            question: "Mengapa minyak tidak mudah bercampur dengan air?",
                            options: [
                                "A.	Air tidak memiliki gaya tarik antarmolekul",
                                "B.	Minyak selalu mengandung banyak air",
                                "C.	Minyak selalu lebih berat daripada air",
                                "D.	Minyak nonpolar, sedangkan air polar"
                            ],
                            correctAnswer: 3
                        },
                        {
                            id: 2,
                            question: "Trigliserida tersusun atas satu molekul gliserol dan ….",
                            options: [
                                "A.	Tiga asam lemak ",
                                "B.	Empat asam lemak",
                                "C.	Satu asam lemak",
                                "D.	Dua asam lemak"
                            ],
                            correctAnswer: 0
                        },
                        {
                            id: 3,
                            question: "Asam lemak tak jenuh memiliki satu atau lebih ikatan rangkap antara atom karbon.",
                            options: [
                                "Benar",
                                "Salah"
                            ],
                            correctAnswer: 0
                        }
                    ],
                    passingScore: 2
                }
            },
            // MATERI 2
            {
                id: 2,
                title: "Sifat Kimia dari Minyak",
                content: `
                    <h3>Hai Chemist!</h3>
                    <p>Pernah penasaran tidak kenapa minyak goreng bisa berubah warna, 
                        bau, atau kualitasnya setelah berkali-kali digunakan? Ternyata, 
                        minyak bukan hanya mengalami perubahan fisik, tetapi juga bisa 
                        mengalami berbagai reaksi kimia.
                    </p>
                    
                    <p>Yuk, kita kenali sifat kimia minyak dan hubungannya dengan lingkungan!</p>
                    <ol type="A">
                        <li><strong> Mengenal Ikatan Rangkap pada Minyak </strong>
                            <p> 
                                Chemist, minyak goreng tersusun terutama dari trigliserida yang 
                                menagndung asam lemak. Pada rantai asam lemak, atom karbon dapat 
                                berikatan melalui ikatan tunggal (C-C) atau ikatan rangkap (C=C).
                            </p>
                            <p> 
                                Ikatan rangkap menjadi salah satu ciri asam lemak tak jenuh. 
                                Keberadaan ikatan ini membuat minyak lebih mudah mengalami 
                                reaksi kimia tertentu, salah satunya oksidasi.
                                (foto ikatan rangkap)
                            </p>
                        </li>
                        <li><strong> Asam Lemak Jenuh dan Tak Jenuh</strong>
                            <p>
                                Tahukah kamu, Chemist? Asam lemak dalam minyak memiliki dua jenis, yaitu:
                            </p>
                            <ul style="list-style-type:disc;">
                                <li>
                                    Asam lemak jenuh
                                    <p>Tidak memiliki ikatan rangkap C=C pada rantai karbonnya.</p>
                                </li>
                                <li>            
                                    Asam lemak tak jenuh
                                    <p>Memiliki satu atau lebih ikatan rangkap C=C.</p>
                                </li>
                            </ul>
                            <p>
                                Minyak nabati umumnya mengandung cukup banyak asam lemak tak jenuh. 
                                Ikatan rangkap pada asam lemak tak jenuh membuatnya lebih mudah mengalami 
                                oksidasi ketika terkena panas dan oksigen.
                            </p>
                            <p style="margin-top: 2rem; padding: 1rem; background: #eef2e6; border-radius: 10px; border-left: 4px solid #8fbc8f;">
                                <strong>Eco-Literacy Corner 🌱</strong> <br>
                                Dengan memahami struktur asam lemak, kita bisa mengetahui mengapa minyak 
                                mengalami perubahan kualitas saat digunakan. <br> Sebagai Chemist yang peduli 
                                lingkungan, kita perlu menggunakan minyak secara bijak dan memperhatikan 
                                kualitasnya, bukan hanya menggunakannya berulang kali tanpa pertimbangan
                            </p>
                        </li>
                        <li><strong> Reaksi Kimia pada Minyak  </strong>
                            <p> 
                                Minyak dapat mengalami berbagai reaksi kimia. 
                                Dua reaksi yang perlu Chemist kenali adalah oksidasi dan hidrolisis.  
                            </p>
                            <ol type="1">
                                <li>
                                    <strong> Oksidasi </strong>
                                    <p> 
                                        Oksidasi merupakan reaksi antara minyak dan oksigen. 
                                        Reaksi ini dapat berlangsung cepat ketika minyak terkena panas.
                                        Akibatnya, minyak dapat mengalami perubahan bau, rasa, dan kualitas. 
                                        Inilah salah satu alasan minyang yang dipanaskan berulang kali dapat 
                                        mengalami penurunan kualitas
                                    </p>
                                </li>
                                <li>
                                    <strong> Hidrolisis </strong>
                                    <p> 
                                        Hidrolisis adalah reaksi pemecahan trigliserida dengan bantuan air. 
                                        Air dapat berqasal dari bahan makanan yang sedang digoreng.
                                        Dalam proses ini, trigliserida dapat terurai menjadi gliserol 
                                        dan asam lemak. Reaksi tersebut dapat memengaruhi kualitas minyak 
                                        selama digunakan.
                                        <p>
                                            <strong> Hubungannya dengan Minyak Jelantah </strong> <br>
                                            Chemist, sekarang coba hubungkan materi ini dengan minyak jelantah!
                                            Minyak yang digunakan berulang kali dapat mengalami perubahan kimia akibat 
                                            panas, oksigen, dan air dari bahan makanan. Perubahan tersebut dapat 
                                            menurunkan kualitas minyak.
                                        </p>
                                        <p>
                                            Selain itu, minyak jelantah juga perlu diperhatikan dari sisi lingkungan. 
                                            jika dibuang langsung ke saluran air atau tanah, minyak dapat mencemari lingkungan.
                                        </p>
                                        <p>
                                            Karena itu, yuk mulai melakukan tindakan sederhana dengan:
                                        </p>
                                        <ul style="list-style-type:disc;">
                                            <li>Gunakan minyak goreng dengan bijak.</li>
                                            <li>Hindari penggunaan minyak yang kualitasnya sudah menurun.</li>
                                            <li>Jangan membuang minyak ke wastafel, tanah, atau sungai.</li>
                                            <li>Kumpulkan minyak jelantah dalam wadah terpisah untuk disalurkan ke tempat pengumpulan atau pengolahan yang sesuai.</li>
                                        </ul>
                                    </p>
                                    <p style="margin-top: 2rem; padding: 1rem; background: #eef2e6; border-radius: 10px; border-left: 4px solid #8fbc8f;">
                                        <strong>Memahami kimia saja belum cukup, Chemist! 🌱</strong> <br>
                                        Kita juga perlu menerapkan pengetahuan tersebut 
                                        dalam kehidupan sehari-hari. <br>
                                        <strong> Eco-literacy </strong> Berarti memahami lingkungan, kepedulian
                                        dan melakukan tindakan nyata untuk menjaga kelestariannya.
                                    </p>
                                </li>
                           
                             </ol>
                        </li>
                    </ol>  
                `,
                quiz: {
                    questions: [
                        {
                            id: 1,
                            question: "Chemist! Apa yang dimaksud dengan oksidasi",
                            options: [
                                "A.	Pencampuran minyak dengan garam",
                                "B.	Perubahan minyak dengan air",
                                "C.	Reaksi minyak dengan oksigen",
                                "D.	Reaksi minyak dengan gula"
                            ],
                            correctAnswer: 2
                        },
                        {
                            id: 2,
                            question: "Apa salah satu faktor yang dapat mempercepat perubahan kualitas minyak saat digunakan?",
                            options: [
                                "A.	Penyimpanan minyak dalam wadah kosong",
                                "B.	Pengaduan mintak tanpa pemanasan",
                                "C.	Paparan panas dan oksigen",
                                "D.	Penggunaan sendok bersih"
                            ],
                            correctAnswer: 2
                        },
                        {
                            id: 3,
                            question: "Membuang minyak jelantah langsung ke saluran air merupakan tindakan yang baik untuk menjaga lingkungan.",
                            options: [
                                "Benar",
                                "Salah"
                            ],
                            correctAnswer: 1
                        }

                    ],
                    passingScore: 2
                }
            },
            
            {
                id: 3,
                title: "Apa yang terjadi saat minyak dipanaskan?",
                content: `
                    <h3>Hai Chemist!</h3>
                    <p>
                        Pernahkan kamu memperhatikan minyak goreng yang digunakan berulang kali?
                        Warnanya mungkin menjadi lebih gelap, aromanya berubah, bahkan teksturnya terasa lebih kental. Mengapa hal tersebut bisa terjadi?
                        Ketika minyak dipanaskan, terutama saat digunakan untuk menggoreng, terjadi beberapa reaksi kimia yang dapat memengaruhi kualitasnya.                    
                    </p>
                    
                    <p>Yuk, kita kenali sifat kimia minyak dan hubungannya dengan lingkungan!</p>
                    <ol type="1">
                        <li><strong> Oksidasi </strong>
                            <p> 
                                (FOTO)
                                Oksidasi merupakan reaksi kimia antara minyak dengan oksigen. 
                                Ketika minyak dipanaskan, reaksi oksidasi dapat berlangsung 
                                lebih cepat, terutama paada minyak yang mengandung asam lemak tak jenuh
                            </p>
                            <p> 
                                <strong>Mengapa demikian? </strong><br>
                                Asam lemak tak jenuh memiliki satu atau lebih ikatan rangkap karbon-karbon
                                (C=C) pada rantai karbonnya. Keberadaan ikatan rangkap menyebabkan atom 
                                hidrogen yang berada di dekatnya lebih mudah terlepas ketika bereaksi, 
                                sehingga asam lemak tersebar lebih rentan mengalami oksidasi dibandingkan 
                                asam lemak jenuh.
                            </p>
                            <p>
                                Ketika minyak terpapar oksigen dan panas, reaksi oksidasi dapat menghasilkan
                                berbagai senyawa baru, seperti hidroperoksida. Senyawa ini selanjutnya dapat 
                                terurai menjadi senyawa lain, seperti aldehida dan keton, yang berkontribusi 
                                terhadap perubahan aroma, rasa, dan kualitas minyak.
                            </p>
                            <p><i>Contoh dalam kehidupan sehari-hari:</i><br>
                                Minyak yang digunakan berulang kali dan terus terpapar udara serta panas dapat
                                mengalami okdisasi sehingga kualitasnya semakin menurun.
                            </p>

                        </li>
                        <li><strong> Hidrolisis</strong>
                            <p>
                                Hidrolisis merupakan reaksi pemecahan molekul trigliserida dengan bantuan air.<br>
                                Saat menggoreng, air yang terkandung dalam bahan makanan tersebut dapat masuk 
                                ke dalam minyak. Air tersebut dapat memicu reaksi hidrolisis sehingga trigliserida 
                                terurai menjadi gliserol dan asam lemak bebas.
                            </p>
                            <p>
                                <strong>Mengapa hal ini penting?</strong><br>
                                Semakin sering minyak digunakan untuk menggoreng, semakin besar kemungkinan minyak
                                mengalami perubahan akibat interaksi dengan air dn panas.
                            </p>
                        </li>    
                        <li><strong>Perubahan Kualitas Minyak</strong>
                            <p>
                                Reaksi oksidasi dan hidrolisis dapat menyebabkan perubahan pada kualitas minyak.
                                 Beberapa perubahan yang dapat diamati antara lain:                            </p>
                            <ul style="list-style-type:disc;">
                                <li>
                                    <strong>Warna</strong>
                                    <p>Minyak menjadi lebih gelap dibandingkan kondisi awal.</p>
                                </li>
                                <li>            
                                    <strong>Aroma</strong>
                                    <p>Muncul aroma yang berbeda dari minyak baru</p>
                                </li>
                                <li>        
                                    <strong>Kekentalan</strong>
                                    <p>Minyak dapat menjadi lebih kental akibat terbentuknya senyawa
                                    hasil reaksi selama pemanasan</p>
                                </li>
                                <li>        
                                    <strong>Komposisi Kimia</strong>
                                    <p>Terbentuk berbagai senyawa baru dan kandungan asam lemak bebas dapat meningkat</p>
                                </li>  
                            </ul>
                            <p>
                                Perubahan tersebut menunjukkan bahwa pemanasan berulang dapat memengaruhi sifat fisik dan kimia minyak. 
                            </p>
                        </li>
                        <li><strong>Bau Ketengikan</strong>
                            <p> 
                                Pernah mencium aroma minyak yang sudah lama digunakan dan terasa kurang sedap? 
                                Aroma tersebut dapat berkaitan dengan proses ketengikan (rancidity). 
                                Ketengikan merupakan kondisi ketika minyak atau lemak mengalami kerusakan 
                                sehingga menghasilkan aroma dan rasa yang tidak diinginkan. 
                                Salah satu penyebabnya adalah oksidasi asam lemak tak jenuh. Reaksi tersebut dapat
                                menghasilkan senyawa seperti aldehida dan keton yang berkontribusi terhadap munculnya
                                bau tengik.
                            </p>
                            <p>       
                                Jadi, bau tengik bukan sekedar perubahan aroma biasa, tetapi menjadi salah satu tanda
                                bahwa minyak telah mengalami penurunan kualitas.
                            </p>
                            <p style="margin-top: 2rem; padding: 1rem; background: #eef2e6; border-radius: 10px; border-left: 4px solid #8fbc8f;">
                                <strong>Apa hubungannya dengan lingkungan? 🌱</strong> <br>
                                Chemist, sekarang kita tahu bahwa minyak yang digunakan berulang kali dapat mengalami berbagai perubahan kimia. 
                                Ketika kualitasnya menurun dan minyak tidak digunakan kembali, minyak tersebut dapat menjadi limbah yang perlu
                                dikelola dengan tepat. Jangan membuang minyak jelantah langsung ke saluran air atau tanah. Kumpulkan dalam
                                wadah tertutup dan salurkan ke tempat pengumpulan atau pengolahan yang sesuai.<br>
                                <strong>Memahami perubahan kimia minyak merupakan langkah awal untuk lebih bijak dalam menggunakan dan mengelola limbah minyak jelantah.</strong> 
                            </p>
                        </li>
                    </ol>  
                `,
                quiz: {
                    questions: [
                        {
                            id: 1,
                            question: "Mengapa minyak yang mengandung banyak asam lemak tak jenuh lebih mudah mengalami oksidasi?",
                            options: [
                                "A.	Karena memiliki lebih banyak atom karbon.",
                                "B.	Karena tidak dapat bereaksi dengan oksigen.",
                                "C.	Karena memiliki ikatan rangkap yang membuatnya lebih rentan mengalami oksidasi.",
                                "D.	Karena memiliki kandungan air yang lebih tinggi."
                            ],
                            correctAnswer: 2
                        },
                        {
                            id: 2,
                            question: "Apa yang terjadi pada minyak ketika mengalami reaksi hidrolisis?",
                            options: [
                                "A.	Trigliserida terurai menjadi gliserol dan asam lemak bebas.",
                                "B.	Minyak berubah jadi air.",
                                "C.	Minyak menghasilkan oksigen.",
                                "D.	Trigliserida berubah menjadi protein."
                            ],
                            correctAnswer: 0
                        },
                        {
                            id: 3,
                            question: "Bau tengik pada minyak yang telah digunakan berulang kali dapat menjadi akibat.",
                            options: [
                                "A.	Penambahan air ke dalam minyak saja.",
                                "B.	Pembentukan senyawa hasil reaksi oksidasi minyak.",
                                "C.	Berkurangnya jumlah oksigen di udara.",
                                "D.	Minyak mengalami proses pendinginan."
                            ],
                            correctAnswer: 1
                        }

                    ],
                    passingScore: 2
                
                },
                
            },
            // MATERI 4
            {
                id: 4,
                title: "Kimia dalam Pengolahan Minyak Jelantah",
                content: `
                    <h3>Hai Chemist!</h3>
                    <p>
                        Pada materi sebelumnya, kita sudah mempelajari bahwa minyak goreng yang digunakan
                        berulang kali dapat mengalami perubahan kimia dan penurunan kualitas. Lalu, apakah 
                        minyak jelantah hanya bisa menjadi limbah?           
                        <br>
                        Ternyata, tidak! Dengan memanfaatkan prinsip-prinsip kimia, minyak jelantah dapat 
                        diolah melalui berbagai proses sehingga berpotensi menjadi bahan baku produk lain 
                        yang lebih bermanfaat.        
                    </p>
                    <p>


                    </p>
                    
                    <p>Yuk, pelajari beberapa proses kimia yang dapat digunakan dalam pengolahan minyak jelantah!</p>
                    <ol type="1">
                        <li><strong> Pemurnian Minyak Jelantah</strong>
                            <p> 
                                Pemurnian merupakan proses untuk mengurangi kotoran dan zat pengotor yang terdapat 
                                dalam minyak jelantah. Selama digunakan untuk menggoreng, minyak dapat tercampur 
                                dengan sisa makanan, partikel kecil, dan berbagai senyawa hasil perubahan kimia.
                                <br>
                                Pemurnian bertujuan memperbaiki karakteristik minyak, seperti warna, kejernihan, 
                                dan kandungan pengotornya.
                            </p>
                            <p> 
                                Beberapa cara pemurnian minyak jelantah antara lain:
                            </p>
                            <ul>
                                <li><strong>Penyaringan</strong>
                                    <p>Memisahkan sisa makanan dan partikel padat dari minyak.</p>    
                                </li>
                                <li><strong>Pengendapan</strong>
                                    <p>Memisahkan kotoran yang mengendap di dasar wadah.</p>    
                                </li>
                                <li><strong>Adsorpsi</strong>
                                    <p>Menggunakan bahan penyerap untuk mengurangi zat pengotor tertentu.</p>    
                                </li>
                            </ul>
                            <p>
                                Perlu diingat, minyak yang telah dimurnikan belum tentu aman untuk digunakan 
                                kembali sebagai minyak konsusi. Pemurnian sederhana tidak selalu menghilangkan 
                                seluruh senyawa hasil kerusakan minyak.
                            </p>
                        </li>
                        <li><strong> Adsorpsi</strong>
                            <p>
                                Adsorpsi merupakan proses penempelan molekuk atau zat tertentu pada permukaan suatu bahan yang disebut adsorben.
                                Dalam pengolahan minyak jelantah, adsorben dapat digunakan untuk membantu mengurangi zat pengotor yang memengaruhi warna dan kualitas minyak.
                                Salah satu bahan yang dapat digunakan sebagai adsorben adalah karbon aktif.
                                Karbon aktif sendiri memiliki banyak pori-pori kecil dan luas permukaan yang besar sehingga dapat mengikat berbagai zat pengotor pada permukaannya.
                            </p>
                            <p>
                                <strong>Bagaimana Prosesnya?</strong><br>
                                Ketika minyak jelantah dikontakkan dengan karbon aktif, sebagian zat pengotor dapat menempel pada permukaan karbon aktif. 
                                Setelah itu, karbon aktif dipisahkan dari minyak proses penyaringan.
                            </p>
                            <p>
                                <strong>Contoh penerapan:</strong><br>
                                Penggunaan karbon aktif dari tempurung kelapa untuk membantu proses pemurnian minyak jelantah.
                            </p>
                        </li>    
                        <li><strong>Esterifikasi</strong>
                            <br>
                            <!-- <img src="" alt="FOTO PERSAMAAN REAKSI"> -->
                            <p>
                                Esterifikasi merupakan reaksi kimia antara asam karboksilat dengan alkohol yang menghasilkan ester dan air.
                                Dalam pengolahan minyak jelantah, proses esterifikasi dapat digunakan untuk mengurangi kandungan asam lemak bebas 
                                <i>(free fatty acid/FFA)</i>, terutama apabila kadarnya cukup tinggi.
                                <br>
                                Asam lemak bebas bereaksi dengan alkohol, misalnya methanol, dengan bantuan katalis
                                asam sehingga menghasilkan ester dan air.
                            </p>
                            <p>
                                <strong>Persamaan Reaksi</strong><br>
                                <span style="border-radius:10px; border: 1.5px solid black; padding: 6px 12px; display: inline-block; margin-top: 5px;">
                                    <i><strong>Asam lemak bebas + Alkohol &rarr; Ester + Air</strong></i>
                                </span>
                                <br>
                                Proses ini sering digunakan sebagai tahap awal dalam pengolahan minyak jelantah menjadi biodiesel
                            </p>

                        </li>
                        <li><strong>Transesterifikasi</strong>
                            <br>
                            <!-- <img src="" alt="FOTO PERSAMAAN REAKSI"> -->
                            <p> 
                                Transesterifikasi merupakan reaksi antara trigliserida dalam minyak dengan alkohol untuk menghasilkan 
                                ester dan gliserol. Dalam pembuatan biodiesel, alkohol yang sering digunakan adalah metanol. Reaksi ini 
                                biasanya dibantu olekh katalis, seperti natrium hidroksida (NaOH) atau kalium hidroksida (KOH)
                            </p>
                                Secara sederhana, reaksinya dapat dituliskan:
                                <br>
                                <span style="border-radius:10px; border: 1.5px solid black; padding: 6px 12px; display: inline-block; margin-top: 5px;">
                                    <i><strong>Trigliserida + Metanol &rarr; Metil ester + Gliserol</strong></i>
                                </span>
                                <br>
                                Metil ester yang dihasilkan merupakan komponen utama biodiesel, sedangkan gliserol menjadi produk samping.
                            </p>
                            <p>Kenali Perbedaan Esterikasi dan Transesterifikasi</p>
                            <br>
                            <table style="width: 100%; border-collapse: separate; border-spacing: 0; border: 1px solid #cccccc; border-radius: 10px; overflow: hidden; font-family: sans-serif; font-size: 14px; color: #333333;">
                                <thead>
                                    <tr style="background-color: #84b282; color: #ffffff;">
                                    <th style="width: 50%; padding: 12px 15px; border-bottom: 1px solid #cccccc; border-right: 1px solid #a6cba4; text-align: center; font-weight: bold;">Esterifikasi</th>
                                    <th style="width: 50%; padding: 12px 15px; border-bottom: 1px solid #cccccc; text-align: center; font-weight: bold;">Transesterifikasi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                    <td style="padding: 12px 15px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Bereaksi dengan asam lemak bebas</td>
                                    <td style="padding: 12px 15px; border-bottom: 1px solid #cccccc;">Bereaksi dengan trigliserida</td>
                                    </tr>
                                    <tr>
                                    <td style="padding: 12px 15px; border-bottom: 1px solid #cccccc; border-right: 1px solid #cccccc;">Menghasilkan ester dan air</td>
                                    <td style="padding: 12px 15px; border-bottom: 1px solid #cccccc;">Menghasilkan ester dan gliserol</td>
                                    </tr>
                                    <tr>
                                    <td style="padding: 12px 15px; border-right: 1px solid #cccccc;">Dapat mengurangi kadar asam lemak bebas</td>
                                    <td style="padding: 12px 15px;">Menghasilkan biodiesel</td>
                                    </tr>
                                </tbody>
                            </table>

          
                        </li>
                    </ol>  
                `,
                quiz: {
                    questions: [
                        {
                            id: 1,
                            question: "Mengapa minyak yang mengandung banyak asam lemak tak jenuh lebih mudah mengalami oksidasi?",
                            options: [
                                "A.	Karena memiliki lebih banyak atom karbon.",
                                "B.	Karena tidak dapat bereaksi dengan oksigen.",
                                "C.	Karena memiliki ikatan rangkap yang membuatnya lebih rentan mengalami oksidasi.",
                                "D.	Karena memiliki kandungan air yang lebih tinggi."
                            ],
                            correctAnswer: 2
                        },
                        {
                            id: 2,
                            question: "Apa yang terjadi pada minyak ketika mengalami reaksi hidrolisis?",
                            options: [
                                "A.	Trigliserida terurai menjadi gliserol dan asam lemak bebas.",
                                "B.	Minyak berubah jadi air.",
                                "C.	Minyak menghasilkan oksigen.",
                                "D.	Trigliserida berubah menjadi protein."
                            ],
                            correctAnswer: 0
                        },
                        {
                            id: 3,
                            question: "Bau tengik pada minyak yang telah digunakan berulang kali dapat menjadi akibat.",
                            options: [
                                "A.	Penambahan air ke dalam minyak saja.",
                                "B.	Pembentukan senyawa hasil reaksi oksidasi minyak.",
                                "C.	Berkurangnya jumlah oksigen di udara.",
                                "D.	Minyak mengalami proses pendinginan."
                            ],
                            correctAnswer: 1
                        }

                    ],
                    passingScore: 2
                
                },
                
            },
            
            

            
        ]
    },
    // BAB 2: Ikatan Kimia
    {
        id: 4,
        title: "BAB 2",
        description: "Ikatan Kimia",
        locked: false,
        subModules: [
            {
                id: 1,
                title: "2.1 Ikatan Ion",
                content: `
                    <h2>Ikatan Ion</h2>
                    <p>Ikatan ion terjadi akibat perpindahan elektron dari satu atom ke atom lain. Atom yang melepas elektron menjadi ion positif (kation), sedangkan atom yang menerima elektron menjadi ion negatif (anion).</p>
                    
                    <h3>Ciri-ciri Ikatan Ion</h3>
                    <ul>
                        <li>Terbentuk antara logam dan non-logam</li>
                        <li>Ada perpindahan elektron</li>
                        <li>Senyawa ion memiliki titik leleh tinggi</li>
                        <li>Dapat menghantarkan listrik dalam keadaan leleh atau larutan</li>
                    </ul>
                    
                    <h3>Video Pembelajaran</h3>
                    <div style="margin: 1.5rem 0;">
                        <a href="https://www.youtube.com/watch?v=hiE4MZ-4LpQ" target="_blank" style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 12px 20px; background: #2d5a27; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">
                            🎬 Tonton Video: Ikatan Ion
                        </a>
                    </div>
                    
                    <h3>Contoh Senyawa Ion</h3>
                    <ul>
                        <li><strong>NaCl</strong> (Natrium Klorida/Garam) - Na melepas 1 elektron, Cl menerima 1 elektron</li>
                        <li><strong>MgO</strong> (Magnesium Oksida) - Mg melepas 2 elektron, O menerima 2 elektron</li>
                        <li><strong>CaCl₂</strong> (Kalsium Klorida)</li>
                    </ul>
                `,
                quiz: {
                    questions: [
                        {
                            id: 1,
                            question: "Ikatan ion terbentuk antara...",
                            options: [
                                "Logam dengan logam",
                                "Non-logam dengan non-logam",
                                "Logam dengan non-logam",
                                "Unsur yang sama"
                            ],
                            correctAnswer: 2
                        },
                        {
                            id: 2,
                            question: "Atom yang melepas elektron akan menjadi...",
                            options: [
                                "Anion",
                                "Kation",
                                "Netral",
                                "Molekul"
                            ],
                            correctAnswer: 1
                        }
                    ],
                    passingScore: 1
                }
            },
            {
                id: 2,
                title: "2.2 Ikatan Kovalen",
                content: `
                    <h2>Ikatan Kovalen</h2>
                    <p>Ikatan kovalen terbentuk akibat pemakaian bersama pasangan elektron antara dua atom non-logam.</p>
                    
                    <h3>Jenis Ikatan Kovalen</h3>
                    <ul>
                        <li><strong>Kovalen Tunggal</strong> - 1 pasang elektron dipakai bersama (contoh: H₂, HCl)</li>
                        <li><strong>Kovalen Rangkap Dua</strong> - 2 pasang elektron dipakai bersama (contoh: O₂, CO₂)</li>
                        <li><strong>Kovalen Rangkap Tiga</strong> - 3 pasang elektron dipakai bersama (contoh: N₂)</li>
                    </ul>
                    
                    <h3>Video Pembelajaran</h3>
                    <div style="margin: 1.5rem 0;">
                        <a href="https://www.youtube.com/watch?v=wXWlsGwWkP8" target="_blank" style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 12px 20px; background: #2d5a27; color: white; text-decoration: none; border-radius: 8px; font-weight: 600;">
                            🎬 Tonton Video: Ikatan Kovalen
                        </a>
                    </div>
                    
                    <h3>Contoh Senyawa Kovalen</h3>
                    <ul>
                        <li><strong>H₂O</strong> (Air) - 2 ikatan kovalen tunggal</li>
                        <li><strong>CO₂</strong> (Karbon Dioksida) - 2 ikatan kovalen rangkap dua</li>
                        <li><strong>CH₄</strong> (Metana) - 4 ikatan kovalen tunggal</li>
                    </ul>
                `,
                quiz: {
                    questions: [
                        {
                            id: 1,
                            question: "Ikatan kovalen terbentuk antara...",
                            options: [
                                "Logam dan logam",
                                "Logam dan non-logam",
                                "Non-logam dan non-logam",
                                "Ion dan atom"
                            ],
                            correctAnswer: 2
                        },
                        {
                            id: 2,
                            question: "Molekul O₂ memiliki ikatan kovalen...",
                            options: [
                                "Tunggal",
                                "Rangkap dua",
                                "Rangkap tiga",
                                "Ion"
                            ],
                            correctAnswer: 1
                        }
                    ],
                    passingScore: 1
                }
            }
        ]
    }
];

// Helper function untuk mendapatkan sub-module by ID
export function getSubModuleById(moduleId, subModuleId) {
    const module = modules.find(m => m.id === moduleId);
    if (!module) return null;

    const subModule = module.subModules.find(sm => sm.id === subModuleId);
    return subModule || null;
}

// Helper function untuk mendapatkan module by ID
export function getModuleById(moduleId) {
    return modules.find(m => m.id === moduleId) || null;
}
