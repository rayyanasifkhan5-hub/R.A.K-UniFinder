let selectedCity = "";
const universities = [
    { name: "NUST", page: "nust.html" },
    { name: "FAST", page: "fast.html" },
    { name: "COMSATS", page: "comsats.html" },
    { name: "CUST", page: "cust.html" },
    { name: "Air University", page: "air.html" },
    { name: "IST", page: "ist.html" },
    { name: "PIEAS", page: "pieas.html" },
    { name: "Quaid-e-Azam University", page: "qau.html" },
    { name: "Bahria University", page: "bahria.html"},
    { name: "SZABIST University", page: "szabist.html"},
    { name: "GIKI", page: "giki.html"},
    { name: "Riphah International University", page:"riphah.html"},
    { name: "International Islamic University", page:"iiui.html"},
    { name: "Muslim Youth University", page:"my.html"},
    { name: "Sarhad University", page:"sarhad.html"},
    { name: "Foundation University", page:"foundation.html"},
    { name: "TMUC", page:"tmuc.html"},
    { name: "LUMS", page:"lums.html"},
    { name: "University of Punjab", page:"uop.html"},
    { name: "uet", page:"uet.html"},
    { name: "UMT", page:"umt.html"},
    { name: "University of Central Punjab", page:"uocp.html"},
    { name: "University of Lahore", page:"universityoflahore.html"},
    { name: "GCU", page:"gcu.html"},
    { name: "University of Peshawar", page: "uniofpesh.html"},
    { name: "University of Karachi", page: "ku.html"},
    { name: "NED", page: "ned.html"},
    { name: "IBA", page: "iba.html"},
    { name: "maju", page: "maju.html"},
    { name: "Habib University", page: "habib.html"},
    { name: "DHA Suffa University", page: "dhasuffa.html"},
    { name: "Greenwhich University", page: "greenwhich.html"},
    { name: "Preston University", page: "preston.html"},
    { name: "Ilma University", page: "ilma.html"},
    { name: "Indus University", page: "indus.html"},
    { name: "KASB", page: "kasbit.html"},
    { name: "Aga Khan University", page: "agakhan.html"},
    { name: "BNU", page: "bnu.html"},
    { name: "Minhaj University", page: "minhaj.html" },
    { name: "University of Education", page: "uoe.html"},
    { name: "Lahore Leads University", page: "llu.html"},
    { name: "Nur International University", page: "nur.html"},
    { name: "Qarshi University", page: "qarshi.html"},
    { name: "Imsciences", page: "imsciences.html"},
    { name: "CECOS", page: "cecos.html"},
    { name: "Islamia College University", page: "islamiauni.html"},
    { name: "CUSIT", page: "cityuni.html"},
    { name: "Shaheed Benazir Bhutto Women University", page: "sbbwu.html"},
    { name: "Brains Institute Peshawar", page: "brains.html"},
    { name: "BUITEMS", page: "balochistanuni.html"},
    { name: "University of Balochistan", page: "uniofbalo.html"},
    { name: "Virtual University", page: "virtual.html"},
    { name: "Sardar Bahadur Khan Women University", page: "sbk.html"},
    { name: "Alhamd", page: "alhamd.html"},
    { name: "University of Rawalpindi", page: "uor.html"},
    { name: "Rawalpindi Women University", page: "rawalpindiwu.html"},
    { name: "University of Swabi", page: "uos.html"},
    { name: "Women University Swabi", page: "wus.html"},
    { name: "Abbottabad University of Science & Technology", page: "aust.html"}
];
function showUniversities(city) {
    selectedCity = city;

    document.getElementById("percentageSection").style.display = "block";
    document.getElementById("result").innerHTML = "";
}

function filterUniversities(percentage) {
    let result = document.getElementById("result");

    if (selectedCity === "islamabad") {

        if (percentage >= 80) {
            result.innerHTML = `
                <h2>Top Universities (80%+)</h2>

                <div class="card-container">

                    <div class="card" onclick="window.location.href='nust.html'">
                        <img src="images/nust.jpg">
                        <span>NUST</span>
                    </div>

                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>

                    <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>

                    <div class="card" onclick="window.location.href='ist.html'">
                        <img src="images/ist.png">
                        <span>IST</span>
                    </div>

                    <div class="card" onclick="window.location.href='pieas.html'">
                        <img src="images/pieas.jpg">
                        <span>PIEAS</span>
                    </div>

                    <div class="card" onclick="window.location.href='qau.html'">
                        <img src="images/qau.jpg">
                        <span>Quaid-e-Azam University</span>
                    </div>

                </div>
            `;
        } 
        
        else if (percentage >= 70) {
            result.innerHTML = `
                <h2>Good Universities (70%+)</h2>

                <div class="card-container">

                    <div class="card" onclick="window.location.href='nust.html'">
                        <img src="images/nust.jpg">
                        <span>NUST</span>
                    </div>

                    <div class="card" onclick="window.location.href='air.html'">
                        <img src="images/air.png">
                        <span>Air University</span>
                    </div>

                    <div class="card" onclick="window.location.href='cust.html'">
                        <img src="images/cust.jpg">
                        <span>CUST</span>
                    </div>

                    <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>

                    <div class="card" onclick="window.location.href='bahria.html'">
                        <img src="images/bahria.jpg">
                        <span>Bahria University</span>
                    </div>

                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST (Business/Engineering)</span>
                    </div>

                    <div class="card" onclick="window.location.href='szabist.html'">
                        <img src="images/szabist.png">
                        <span>SZABIST</span>
                    </div>

                    <div class="card" onclick="window.location.href='ist.html'">
                        <img src="images/ist.png">
                        <span>IST</span>
                    </div>

                    <div class="card" onclick="window.location.href='nutech.html'">
                        <img src="images/nutech.png">
                        <span>NUTECH</span>
                    </div>

                </div>
            `;
        }

        else if (percentage >= 60) {
            result.innerHTML = `
                <h2>Good Universities (60%+)</h2>

                <div class="card-container">

                    <div class="card" onclick="window.location.href='air.html'">
                        <img src="images/air.png">
                        <span>Air University(Accounting & Finance)</span>
                    </div>

                    <div class="card" onclick="window.location.href='cust.html'">
                        <img src="images/cust.jpg">
                        <span>CUST</span>
                    </div>

                    <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>

                    <div class="card" onclick="window.location.href='bahria.html'">
                        <img src="images/bahria.jpg">
                        <span>Bahria University</span>
                    </div>

                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST (Business)</span>
                    </div>

                    <div class="card" onclick="window.location.href='szabist.html'">
                        <img src="images/szabist.png">
                        <span>SZABIST</span>
                    </div>

                    <div class="card" onclick="window.location.href='numl.html'">
                        <img src="images/numl.jpg">
                        <span>NUML</span>
                    </div>

                    <div class="card" onclick="window.location.href='iiui.html'">
                        <img src="images/iiui.png">
                        <span>IIUI</span>
                    </div>

                    <div class="card" onclick="window.location.href='riphah.html'">
                        <img src="images/riphah.jpg">
                        <span>Riphah University</span>
                    </div>

                </div>
            `;
        }
        else if (percentage >= 50) {
            result.innerHTML = `
                <h2>More Universities (50%+)</h2>

                <div class="card-container">

                    <div class="card" onclick="window.location.href='air.html'">
                        <img src="images/air.png">
                        <span>Air University</span>
                    </div>

                    <div class="card" onclick="window.location.href='szabist.html'">
                        <img src="images/szabist.png">
                        <span>SZABIST</span>
                    </div>

                    <div class="card" onclick="window.location.href='cust.html'">
                        <img src="images/cust.jpg">
                        <span>CUST</span>
                    </div>

                    <div class="card" onclick="window.location.href='riphah.html'">
                        <img src="images/riphah.jpg">
                        <span>Riphah University</span>
                    </div>

                    <div class="card" onclick="window.location.href='bahria.html'">
                        <img src="images/bahria.jpg">
                        <span>Bahria University</span>
                    </div>

                    <div class="card" onclick="window.location.href='iiui.html'">
                        <img src="images/iiui.png">
                        <span>IIUI</span>
                    </div>

                    <div class="card" onclick="window.location.href='iqrah.html'">
                        <img src="images/iqrah.jpg">
                        <span>Iqra University</span>
                    </div>

                    <div class="card" onclick="window.location.href='my.html'">
                        <img src="images/my.jpg">
                        <span>MY University</span>
                    </div>

                    <div class="card" onclick="window.location.href='sarhad.html'">
                        <img src="images/sarhad.png">
                        <span>Sarhad University</span>
                    </div>

                    <div class="card" onclick="window.location.href='nutech.html'">
                        <img src="images/numl.jpg">
                        <span>NUML</span>
                    </div>

                </div>
            `;
        }
    }

        else if (selectedCity === "lahore") {
            if (percentage >= 80) {
                result.innerHTML =`
                <h2>Top Universities (80%+)</h2>

                <div class="card-container">
                    <div class="card" onclick="window.location.href='lums.html'">
                            <img src="images/lums.png">
                            <span>LUMS</span>
                    </div>
                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>
                    <div class="card" onclick="window.location.href='uop.html'">
                        <img src="images/uop.png">
                        <span>University of Punjab</span>
                    </div>
                    <div class="card" onclick="window.location.href='uet.html'">
                        <img src="images/uet.png">
                        <span>University of Engineering & Technology(Lahore)</span>
                    </div>
                    <div class="card" onclick="window.location.href='universityoflahore.html'">
                        <img src="images/uol.png">
                        <span>University of Lahore</span>
                    </div>
                    <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>
                `;
            }

            else if (percentage >=70) {
                result.innerHTML = `
                    <h2>Good Universities (70%+)</h2>
                    <div class="card-container">
                     <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>
                    <div class="card" onclick="window.location.href='umt.html'">
                        <img src="images/umt.png">
                        <span>UMT</span>
                    </div>
                    <div class="card" onclick="window.location.href='gcu.html'">
                        <img src="images/gcu.jpg">
                        <span>Government College University(GCU)</span>
                    </div>
                    
                    <div class="card" onclick="window.location.href='bnu.html'">
                        <img src="images/bnu.jpg">
                        <span>Beaconhouse National University(BNU)</span>
                    </div>
                    <div class="card" onclick="window.location.href='uocp.html'">
                        <img src="images/uop.jpg">
                        <span>University of Central Punjab</span>
                    </div>
                     <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>
                    <div class="card" onclick="window.location.href='uoe.html'">
                        <img src="images/uoe.png">
                        <span>University of Education</span>
                    </div>
                `;
            }

            else if (percentage >= 60) {
                result.innerHTML = `
                    <h2>Good Universities (60%+)</h2>
                    <div class="card-container">
                    <div class="card" onclick="window.location.href='umt.html'">
                        <img src="images/umt.png">
                        <span>UMT</span>
                    </div>
                    <div class="card" onclick="window.location.href='minhaj.html'">
                        <img src="images/min.jpg">
                        <span>Minhaj University</span>
                    </div>
                    <div class="card" onclick="window.location.href='uocp.html'">
                        <img src="images/uop.jpg">
                        <span>University of Central Punjab</span>
                    </div>
                    <div class="card" onclick="window.location.href='bnu.html'">
                        <img src="images/bnu.jpg">
                        <span>Beaconhouse National University(BNU)</span>
                    </div>
                    
                    <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>
                    <div class="card" onclick="window.location.href='uoe.html'">
                        <img src="images/uoe.png">
                        <span>University of Education</span>
                    </div>
                `;
            }

            else if(percentage >= 50) {
                result.innerHTML = `
                    <h2>More Universities (50%+)</h2>
                    <div class="card-container">
                    <div class="card" onclick="window.location.href='minhaj.html'">
                        <img src="images/min.jpg">
                        <span>Minhaj University</span>
                    </div>
                     <div class="card" onclick="window.location.href='umt.html'">
                        <img src="images/umt.png">
                        <span>UMT</span>
                    </div>
                    <div class="card" onclick="window.location.href='bnu.html'">
                        <img src="images/bnu.jpg">
                        <span>Beaconhouse National University(BNU)</span>
                    </div>
                    <div class="card" onclick="window.location.href='llu.html'">
                        <img src="images/llu.jpg">
                        <span>Lahore Leads University</span>
                    </div>
                    <div class="card" onclick="window.location.href='qarshi.html'">
                        <img src="images/qarshi.jpg">
                        <span>Qarshi University</span>
                    </div>
                    <div class="card" onclick=window.location.href='nur.html'>
                        <img src="images/nur.png">
                        <span>Nur International University</span>
                    </div>
                `;
            }

        }

        else if (selectedCity === "rawalpindi") {
            if (percentage >= 80) {
                result.innerHTML =`
                <h2>Top Universities (80%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='ist.html'">
                        <img src="images/ist.png">
                        <span>IST</span>
                    </div>
                `;
            }
            else {
                result.innerHTML = `
                <h2>Other Universities (below 80%)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='foundation.html'">
                        <img src="images/foundation.png">
                        <span>Foundation University</span>
                    </div>
                    <div class="card" onclick="window.location.href='uor.html'">
                        <img src="images/uor.jpg">
                        <span>University of Rawalpindi</span>
                    </div>
                    <div class="card" onclick="window.location.href='tmuc.html'">
                        <img src="images/tmuc.jpg">
                        <span>The Millennium Universal College(TMUC)</span>
                    </div>
                     <div class="card" onclick="window.location.href='rawalpindiwu.html'">
                        <img src="images/rawalpindiwu.jpg">
                        <span>Rawalpindi Women University</span>
                    </div>
                    <div class="card" onclick="window.location.href='virtual.html'">
                        <img src="images/virtual.png">
                        <span>Virtual University of Pakistan</span>
                    </div>
                `;
            }
        }

        else if (selectedCity === "peshawar") {
            if (percentage >= 80) {
                result.innerHTML = `
                <h2>Top Universities (80%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>
                    <div class="card" onclick="window.location.href='uniofpesh.html'">
                        <img src="images/universityp.png">
                        <span>University of Peshawar</span>
                    </div>
                     
                    <div class="card" onclick="window.location.href='uet.html'">
                        <img src="images/uet.png">
                        <span>University of Engineering & Technology(Peshawar)</span>
                    </div>
                `;
            }
            else if (percentage >= 70) {
                result.innerHTML = `
                <h2>Other Universities (70%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>

                    <div class="card" onclick="window.location.href='uet.html'">
                        <img src="images/uet.png">
                        <span>University of Engineering & Technology(Peshawar)</span>
                    </div>

                    <div class="card" onclick="window.location.href='iqrah.html'">
                        <img src="images/iqrah.jpg">
                        <span>Iqra University</span>
                    </div>
                    <div class="card" onclick="window.location.href='imsciences.html'">
                        <img src="images/imsciences.png">
                        <span>IM Sciences</span>
                    </div>
                    <div class="card" onclick="window.location.href='cityuni.html'">
                        <img src="images/cityuni.png">
                        <span>City University of Sciences and Technology(CUSIT)</span>
                    </div>
                    <div class="card" onclick="window.location.href='islamiauni.html'">
                        <img src="images/islamiauni.jpg">
                        <span>Islamia College University</span>
                    </div>
                    <div class="card" onclick="window.location.href='sbbwu.html'">
                        <img src="images/bhuttouni.jpg">
                        <span>Shaheed Benazir Bhutto Women University</span>
                    </div>
                `;
            }
            else if (percentage >= 60) {
                result.innerHTML = `
                <h2>More Universities (60%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>
                    <div class="card" onclick="window.location.href='iqrah.html'">
                        <img src="images/iqrah.jpg">
                        <span>Iqra University</span>
                    </div>
                    <div class="card" onclick="window.location.href='imsciences.html'">
                        <img src="images/imsciences.png">
                        <span>IM Sciences</span>
                    </div>
                    <div class="card" onclick="window.location.href='cityuni.html'">
                        <img src="images/cityuni.png">
                        <span>City University of Sciences and Technology(CUSIT)</span>
                    </div>
                    <div class="card" onclick="window.location.href='islamiauni.html'">
                        <img src="images/islamiauni.jpg">
                        <span>Islamia College University</span>
                    </div>
                    <div class="card" onclick="window.location.href='numl.html'">
                        <img src="images/numl.jpg">
                        <span>NUML</span>
                    </div>
                    <div class="card" onclick="window.location.href='cecos.html'">
                        <img src="images/cecos.jpg">
                        <span>CECOS</span>
                    </div>
                `;
            }
            else if (percentage >= 50) {
                result.innerHTML = `
                <h2>More Options (50%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='islamiauni.html'">
                        <img src="images/islamiauni.jpg">
                        <span>Islamia College University</span>
                    </div>
                    <div class="card" onclick="window.location.href='iqrah.html'">
                        <img src="images/iqrah.jpg">
                        <span>Iqra University</span>
                    </div>
                    <div class="card" onclick="window.location.href='sarhad.html'">
                        <img src="images/sarhad.png">
                        <span>Sarhad University</span>
                    </div>
                    <div class="card" onclick="window.location.href='cecos.html'">
                        <img src="images/cecos.jpg">
                        <span>CECOS</span>
                    </div>
                    <div class="card" onclick="window.location.href='numl.html'">
                        <img src="images/numl.jpg">
                        <span>NUML</span>
                    </div>
                    <div class="card" onclick="window.location.href='imsciences.html'">
                        <img src="images/imsciences.png">
                        <span>IM Sciences</span>
                    </div>
                    <div class="card" onclick="window.location.href='cityuni.html'">
                        <img src="images/cityuni.png">
                        <span>City University of Sciences and Technology(CUSIT)</span>
                    </div>
                    <div class="card" onclick="window.location.href='brains.html'">
                        <img src="images/brains.jpg">
                        <span>Brains Institute Peshawar</span>
                    </div>
                    <div class="card" onclick="window.location.href='sbbwu.html'">
                        <img src="images/bhuttouni.jpg">
                        <span>Shaheed Benazir Bhutto Women University</span>
                    </div>
                `;
            }
        }

        else if (selectedCity === "swabi") {
            if (percentage >= 80) {
                result.innerHTML = `
                <h2>Top Universities (80%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='giki.html'">
                        <img src="images/giki.png">
                        <span>GIKI</span>
                    </div>
                `;
            }
            else if (percentage >= 70) {
                result.innerHTML = `
                <h2>Good Universities (70%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='giki.html'">
                        <img src="images/giki.png">
                        <span>GIKI</span>
                    </div>
                    <div class="card" onclick="window.location.href='uos.html'">
                        <img src="images/swabiuni.jpg">
                        <span>University of Swabi</span>
                    </div>
                    <div class="card" onclick="window.location.href='wus.html'">
                        <img src="images/womenswabiuni.jpg">
                        <span>Women University Swabi</span>
                    </div>
                `;
            }
            else if (percentage >= 60) {
                result.innerHTML = `
                <h2>More Options (60%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='giki.html'">
                        <img src="images/giki.png">
                        <span>GIKI</span>
                    </div>
                     <div class="card" onclick="window.location.href='uos.html'">
                        <img src="images/swabiuni.jpg">
                        <span>University of Swabi</span>
                    </div>
                    <div class="card" onclick="window.location.href='wus.html'">
                        <img src="images/womenswabiuni.jpg">
                        <span>Women University Swabi</span>
                    </div>
                `;
            }
            else if (percentage >= 50) {
                result.innerHTML = `
                <h2>Remaining Options (50%+)</h2>
                 <div class="card-container">
                      <div class="card" onclick="window.location.href='uos.html'">
                        <img src="images/swabiuni.jpg">
                        <span>University of Swabi</span>
                    </div>
                    <div class="card" onclick="window.location.href='wus.html'">
                        <img src="images/womenswabiuni.jpg">
                        <span>Women University Swabi</span>
                    </div>
                    
                `;
            }
        }
        else if (selectedCity === "karachi") {
            if (percentage >= 80) {
                result.innerHTML =`
                <h2>Top Universities (80%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='ku.html'">
                        <img src="images/ku.jpg">
                        <span>University of Karachi</span>
                    </div>
                    <div class="card" onclick="window.location.href='ned.html'">
                        <img src="images/ned.png">
                        <span>NED</span>
                    </div>
                    <div class="card" onclick="window.location.href='iba.html'">
                        <img src="images/iba.png">
                        <span>IBA</span>
                    </div>
                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>
                `;
            }
            else if (percentage >= 70) {
                result.innerHTML =`
                <h2>Top Universities (70%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='ku.html'">
                        <img src="images/ku.jpg">
                        <span>University of Karachi</span>
                    </div>
                    <div class="card" onclick="window.location.href='ned.html'">
                        <img src="images/ned.png">
                        <span>NED</span>
                    </div>
                    <div class="card" onclick="window.location.href='iba.html'">
                        <img src="images/iba.png">
                        <span>IBA</span>
                    </div>
                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>
                    <div class="card" onclick="window.location.href='maju.html'">
                        <img src="images/maju.jpg">
                        <span>Muhammad Ali Jinnah University</span>
                    </div>
                    <div class="card" onclick="window.location.href='agakhan.html'">
                        <img src="images/agha.png">
                        <span>Aga Khan University</span>
                    </div>
                    <div class="card" onclick="window.location.href='habib.html'">
                        <img src="images/habib.jpg">
                        <span>Habib University</span>
                    </div>
                    <div class="card" onclick="window.location.href='dhasuffa.html'">
                        <img src="images/dhasuffa.png">
                        <span>DHA Suffa University</span>
                    </div>
                   <div class="card" onclick="window.location.href='bahria.html'">
                        <img src="images/bahria.jpg">
                        <span>Bahria University</span>
                    </div>
                `;
            }

            else if (percentage >= 60) {
                result.innerHTML =`
                <h2>Top Universities (60%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="showDetails('ned')">
                        <img src="images/ned.png">
                        <span>NED</span>
                    </div>
                    <div class="card" onclick="window.location.href='fast.html'">
                        <img src="images/fast.png">
                        <span>FAST</span>
                    </div>
                    <div class="card" onclick="window.location.href='habib.html'">
                        <img src="images/habib.jpg">
                        <span>Habib University</span>
                    </div>
                    <div class="card" onclick="window.location.href='dhasuffa.html'">
                        <img src="images/dhasuffa.png">
                        <span>DHA Suffa University</span>
                    </div>
                    <div class="card" onclick="window.location.href='agakhan.html'">
                        <img src="images/agha.png">
                        <span>Aga Khan University</span>
                    </div>
                   <div class="card" onclick="window.location.href='bahria.html'">
                        <img src="images/bahria.jpg">
                        <span>Bahria University</span>
                    </div>
                    <div class="card" onclick="window.location.href='iqrah.html'">
                        <img src="images/iqrah.jpg">
                        <span>Iqra University</span>
                    </div>
                    <div class="card" onclick="window.location.href='greenwhich.html'">
                        <img src="images/greenwhich.png">
                        <span>University of Greenwhich</span>
                    </div>
                    <div class="card" onclick="window.location.href='preston.html'">
                        <img src="images/preston.png">
                        <span>Preston University</span>
                    </div>
                    <div class="card" onclick="window.location.href='ilma.html'">
                        <img src="images/ilma.png">
                        <span>Ilma University</span>
                    </div>
                    <div class="card" onclick="window.location.href='indus.html'">
                        <img src="images/indus.jpg">
                        <span>Indus University Karachi</span>
                    </div>
                    <div class="card" onclick="window.location.href='kasbit.html'">
                        <img src="images/kasbit.png">
                        <span>KASB Institute of Technology</span>
                    </div>
                    <div class="card" onclick="window.location.href='maju.html'">
                        <img src="images/maju.jpg">
                        <span>Muhammad Ali Jinnah University</span>
                    </div>
                `;
            }
            else if (percentage >= 50) {
                result.innerHTML =`
                <h2>Top Universities (50%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='maju.html'">
                        <img src="images/maju.jpg">
                        <span>Muhammad Ali Jinnah University</span>
                    </div>
                    <div class="card" onclick="window.location.href='habib.html'">
                        <img src="images/habib.jpg">
                        <span>Habib University</span>
                    </div>
                    <div class="card" onclick="window.location.href='dhasuffa.html'">
                        <img src="images/dhasuffa.png">
                        <span>DHA Suffa University</span>
                    </div>
                   <div class="card" onclick="window.location.href='bahria.html'">
                        <img src="images/bahria.jpg">
                        <span>Bahria University</span>
                    </div>
                    <div class="card" onclick="window.location.href='iqrah.html'">
                        <img src="images/iqrah.jpg">
                        <span>Iqra University</span>
                    </div>
                    <div class="card" onclick="window.location.href='agakhan.html'">
                        <img src="images/agha.png">
                        <span>Aga Khan University</span>
                    </div>
                    <div class="card" onclick="window.location.href='greenwhich.html'">
                        <img src="images/greenwhich.png">
                        <span>University of Greenwhich</span>
                    </div>
                    <div class="card" onclick="window.location.href='preston.html'">
                        <img src="images/preston.png">
                        <span>Preston University</span>
                    </div>
                    <div class="card" onclick="window.location.href='ilma.html'">
                        <img src="images/ilma.png">
                        <span>Ilma University</span>
                    </div>
                    <div class="card" onclick="window.location.href='indus.html'">
                        <img src="images/indus.jpg">
                        <span>Indus University Karachi</span>
                    </div>
                    <div class="card" onclick="window.location.href='kasbit.html'">
                        <img src="images/kasbit.png">
                        <span>KASB Institute of Technology</span>
                    </div>
                `;
            } 
        }
        else if (selectedCity === "quetta") {
            if (percentage >= 80) {
                result.innerHTML =`
                <h2>Top Universities (80%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='balochistanuni.html'">
                        <img src="images/balochistanuni.jpg">
                        <span>Balochistan University of Information Technology</span>
                    </div>
                    <div class="card" onclick="window.location.href='uniofbalo.html'">
                        <img src="images/uniofbalo.png">
                        <span>University of Balochistan</span>
                    </div>
                `;
            }
            else {
                result.innerHTML = `
                <h2>Other Universities (below 80%)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='virtual.html'">
                        <img src="images/virtual.png">
                        <span>Virtual University of Pakistan</span>
                    </div>
                    <div class="card" onclick="window.location.href='sbk.html'">
                        <img src="images/sbk.jpg">
                        <span>Sardar Bahadur Khan Women's University</span>
                    </div>
                    <div class="card" onclick="window.location.href='alhamd.html'">
                        <img src="images/alhamd.jpg">
                        <span>Alhamd Islamic University</span>
                    </div>
                    <div class="card" onclick="window.location.href='balochistanuni.html'">
                        <img src="images/balochistanuni.jpg">
                        <span>Balochistan University of Information Technology</span>
                    </div>
                    <div class="card" onclick="window.location.href='uniofbalo.html'">
                        <img src="images/uniofbalo.png">
                        <span>University of Balochistan</span>
                    </div>
                `;
            }
        }

         else if (selectedCity === "abbottabad") {
            if (percentage >= 80) {
                result.innerHTML =`
                <h2>Top Universities (80%+)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>
                    <div class="card" onclick="window.location.href='uet.html'">
                        <img src="images/uet.png">
                        <span>University of Engineering & Technology(Peshawar)</span>
                    </div>
                    <div class="card" onclick="window.location.href='aust.html'">
                        <img src="images/abbottabaduni.jpg">
                        <span>AUST</span>
                    </div>
                `;
            }
            else {
                result.innerHTML = `
                <h2>Other Universities (below 80%)</h2>
                <div class="card-container">
                    <div class="card" onclick="window.location.href='comsats.html'">
                        <img src="images/comsats.jpg">
                        <span>COMSATS</span>
                    </div>
                    <div class="card" onclick="window.location.href='uet.html'">
                        <img src="images/uet.png">
                        <span>University of Engineering & Technology(Peshawar)</span>
                    </div>
                    <div class="card" onclick="window.location.href='aust.html'">
                        <img src="images/abbottabaduni.jpg">
                        <span>AUST</span>
                    </div>
                `;
            }
        }
}

function searchUniversity() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let result = document.getElementById("result");

    result.innerHTML = "";

    if (input === "") return;

    let filtered = universities.filter(uni =>
        uni.name.toLowerCase().includes(input)
    );

    if (filtered.length === 0) {
        result.innerHTML = "<p>No university found</p>";
        return;
    }

    filtered.forEach(uni => {
        result.innerHTML += `
            <div class="card" onclick="window.location.href='${uni.page}'">
                <span>${uni.name}</span>
            </div>
        `;
    });
}
function showSuggestions() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let suggestionBox = document.getElementById("suggestions");

    suggestionBox.innerHTML = "";

    if (input === "") return;

    let filtered = universities.filter(uni =>
        uni.name.toLowerCase().includes(input)
    );

    filtered.forEach(uni => {
        let div = document.createElement("div");
        div.classList.add("suggestion-item");
        div.innerText = uni.name;

        div.onclick = () => {
    window.location.href = uni.page;
    suggestionBox.innerHTML = "";
};

        suggestionBox.appendChild(div);
    });
}

console.log("script loaded");

// =========================
// FAVORITES SYSTEM (FIXED)
// =========================
function toggleFavorite(btn) {
    let university = btn.getAttribute("data-name");
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(university)) {
        favorites = favorites.filter(u => u !== university);
        btn.innerHTML = "🤍 Save to Favorites";
        btn.classList.remove("active");
    } else {
        favorites.push(university);
        btn.innerHTML = "❤️ Saved";
        btn.classList.add("active");
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
}

// =========================
// LOAD FAVORITES (SAFE)
// =========================
function loadFavorites() {
    let list = document.getElementById("favList");
    if (!list) return; // IMPORTANT FIX

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.length === 0) {
        list.innerHTML = "<li>No favorites added yet</li>";
        return;
    }

    list.innerHTML = "";

    favorites.forEach(university => {
        list.innerHTML += "<li>🎓 " + university + "</li>";
    });
}

// run ONLY if page has favList
document.addEventListener("DOMContentLoaded", loadFavorites);

// =========================
// BUTTON STATE RESTORE
// =========================
window.addEventListener("DOMContentLoaded", function () {
    let btn = document.querySelector(".fav-btn");
    if (!btn) return;

    let university = btn.getAttribute("data-name");
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(university)) {
        btn.innerHTML = "❤️ Saved";
        btn.classList.add("active");
    }
});

// =========================
// ANIMATION (SAFE)
// =========================
document.addEventListener("DOMContentLoaded", function () {
    const boxes = document.querySelectorAll(".detail-box");

    if (boxes.length === 0) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    boxes.forEach(box => observer.observe(box));
});

const cityUniversities = {
    Islamabad: ["NUST", "FAST", "COMSATS", "Air University", "Bahria University"],
    Rawalpindi: ["Arid Agriculture University", "Fazaia College"],
    Lahore: ["UET", "LUMS", "UCP", "University of Lahore", "PU"],
    Peshawar: ["UET Peshawar", "University of Peshawar"],
    Swabi: ["Ghulam Ishaq Khan Institute (GIKI nearby)"]
};

function filterCity(city) {
    const box = document.getElementById("uniList");

    let html = `<h3>🏙️ ${city} Universities</h3><div class="uni-grid">`;

    cityUniversities[city].forEach(u => {
        html += `<div class="uni-card">${u}</div>`;
    });

    html += `</div>`;

    box.innerHTML = html;
}
document.addEventListener("DOMContentLoaded", () => {

    const boxes = document.querySelectorAll(".detail-box");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    boxes.forEach(box => observer.observe(box));

});

function createParticles() {
    const container = document.querySelector(".particles");

    for (let i = 0; i < 40; i++) {
        let particle = document.createElement("span");

        // random position
        particle.style.left = Math.random() * 100 + "vw";

        // random size
        let size = Math.random() * 4 + 2;
        particle.style.width = size + "px";
        particle.style.height = size + "px";

        // random speed
        particle.style.animationDuration = (Math.random() * 5 + 5) + "s";

        // random delay
        particle.style.animationDelay = Math.random() * 5 + "s";

        container.appendChild(particle);
    }
}

createParticles();

function saveProfile() {

    let user = {
        name: document.getElementById("name").value,
        percent: document.getElementById("percent").value,
        field: document.getElementById("field").value
    };

    localStorage.setItem("userProfile", JSON.stringify(user));

    alert("Profile Saved Successfully!");
}

window.onload = function () {

    let data = localStorage.getItem("userProfile");

    if (data) {
        let user = JSON.parse(data);

        document.getElementById("name").value = user.name || "";
        document.getElementById("percent").value = user.percent || "";
        document.getElementById("field").value = user.field || "";
    }
};

