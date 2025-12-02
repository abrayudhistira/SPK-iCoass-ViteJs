
// Menghitung MAUT (Multi Attribute Utility Theory)
function operateMatrix(A, B) {
    var temp = [];
    for (var i = 0; i < A.length; i++) {
        var row = [];
        for (var j = 0; j < A[i].length; j++) {
            var subtractionResult = B[j] - A[i][j] ;
            var value = subtractionResult >= 0 ? 100 - subtractionResult : subtractionResult;
            row.push(value);
        }
        temp.push(row);
    }
    var result = temp ;
    temp  = [];
    return result;
}

// Menghitung Matriks Kedekatan (Similarity Matrix)
// Semakin dekat A[i][j] (profil penyakit) ke B[j] (input user), semakin besar nilainya.
function calculateSimilarityMatrix(A, B) {
    var similarityMatrix = [];
    
    // Asumsi: Input user B[j] dan nilai profil A[i][j] sama-sama berskala 0-100.
    const maxScale = 100;

    for (var i = 0; i < A.length; i++) {
        var row = [];
        for (var j = 0; j < A[i].length; j++) {
            // Hitung selisih absolut (Jarak)
            var distance = Math.abs(A[i][j] - B[j]);
            
            // Konversi Jarak menjadi Skor Kedekatan/Kecocokan (Similarity Score)
            // Skor = 100 - Jarak. Skor akan berkisar 0 hingga 100.
            // Skor 100 berarti kecocokan sempurna. Skor 0 berarti jarak maksimal (0 dan 100).
            var similarityScore = maxScale - distance; 
            
            row.push(similarityScore);
        }
        similarityMatrix.push(row);
    }
    return similarityMatrix;
}
// Menentukan nilai Minimum
function minValuesPerColumn(A) {
    var minValues = [];
    for (var j = 0; j < A[0].length; j++) {
        var min = A[0][j];
        for (var i = 1; i < A.length; i++) {
            if (A[i][j] < min) {
                min = A[i][j];
            }
        }
        minValues.push(min);
    }
    return minValues;
}
//Menentukan Nilai Max
function maxValuesPerColumn(A) {
    var maxValues = [];
    for (var j = 0; j < A[0].length; j++) {
        var max = A[0][j];
        for (var i = 1; i < A.length; i++) {
            if (A[i][j] > max) {
                max = A[i][j];
            }
        }
        maxValues.push(max);
    }
    return maxValues;
}
// Menentukan Normalisasi Matrix
function normalizeColumns(A, minValues, maxValues) {
    var normalizedMatrix = [];
    for (var i = 0; i < A.length; i++) {
        var row = [];
        for (var j = 0; j < A[i].length; j++) {
            var normalizedValue = (A[i][j] - minValues[j]) / (maxValues[j] - minValues[j]);
            row.push(normalizedValue);
        }
        normalizedMatrix.push(row);
    }
    return normalizedMatrix;
}
// Menentukan Nilai Utility
function calculateUtility(A, weights) {
    //var normalizedMatrix = normalizeColumns(A);
    var utilityMatrix = [];
    for (var i = 0; i < A.length; i++) {
        var row = [];
        for (var j = 0; j < A[i].length; j++) {
            var utilityValue = A[i][j] * weights[j];
            row.push(utilityValue);
        }
        utilityMatrix.push(row);
    }
    return utilityMatrix;
}
// Menentukan Hasil Total
function sumRowTotal(utilityMatrix) {
    var rowTotal = [];
    for (var i = 0; i < utilityMatrix.length; i++) {
        var sum = utilityMatrix[i].reduce(function(acc, val) {
            return acc + val;
        }, 0);
        rowTotal.push(sum);
    }
    return rowTotal;
}
// Menentukan Rank
function rankProdi(nilai, prodi, topN) {
    // Membuat array objek yang berisi nilai dan nama program studi
    var prodiRank = [];
    for (var i = 0; i < nilai.length; i++) {
        prodiRank.push({ nilai: nilai[i], prodi: prodi[i] });
    }

    // Mengurutkan array prodiRank berdasarkan nilai secara menurun
    prodiRank = prodiRank.sort(function(a, b) {
        return b.nilai - a.nilai;
    });

    // Mengambil N rank teratas
    const topNRanks = prodiRank.slice(0, topN);

    const topNProdi = topNRanks.map(entry => entry.prodi);

    // Mengembalikan objek JSON dengan pasangan key prodi dan nilai
    return topNProdi;
}

// pilihGejala.jsx
export function pilihGejala(gusikemerahan,gusibengkak,gusimudahberdarah,gusibertangkai,gusiturun,gusitidakadarasasakit,gusiterasasakit,gusiterasagatal,sakitatautidaknyamansaatmengunyahmenggigit,terdapatkaranggigi,
    baumulut,terdapatselaputputihdigusi,bengkakkemerahanpadagusiadaputihdibagiantengah,gigigoyang,gigitibatibagoyang,gigiterlihatpanjang,akargigiterlihat,terdapatrasabesi,mulutterasacairanamis,bengkakdannyeritekanpadabagianpipi,demam,penyakitgula, checklistbobot, prodi) {

    console.log('checklistbobot', checklistbobot)
    console.log('program studi', prodi);
    const data = [
        [ 80, 65, 70, 55, 0, 0, 0, 0, 0, 50, 0, 0, 0, 0, 0, 0, 0, 0, 85, 0, 85, 0], // Gingivitis marginalis cronis
        [ 70, 70, 60, 70, 70, 70, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 60, 60, 60, 0], // Periodontitis kronis
        [ 85, 70, 70, 75, 65, 70, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 65, 50, 65, 0], // Periodontitis agresif
        [ 65, 65, 60, 60, 50, 50, 0, 0, 0, 50, 50, 0, 0, 0, 0, 0, 0, 0, 60, 60, 50, 0], // Abses periodontal
        [ 85, 70, 70, 75, 65, 70, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 65, 50, 65, 0], // Acute necrotic ulcerative gingivitis (ANUG)
        [ 65, 65, 60, 60, 50, 50, 0, 0, 0, 50, 50, 0, 0, 0, 0, 0, 0, 0, 60, 60, 50, 0]
    ]
    const dataUser=[gusikemerahan,gusibengkak,gusimudahberdarah,gusibertangkai,gusiturun,gusitidakadarasasakit,gusiterasasakit,gusiterasagatal,sakitatautidaknyamansaatmengunyahmenggigit,terdapatkaranggigi,
        baumulut,terdapatselaputputihdigusi,bengkakkemerahanpadagusiadaputihdibagiantengah,gigigoyang,gigitibatibagoyang,gigiterlihatpanjang,akargigiterlihat,terdapatrasabesi,
        mulutterasacairanamis,bengkakdannyeritekanpadabagianpipi,demam,penyakitgula]
    // const HasilOperasi1=operateMatrix(data, dataUser);
    // const HasilMin=minValuesPerColumn(HasilOperasi1);
    // const HasilMax=maxValuesPerColumn(HasilOperasi1);
    // const NormalisasiMatrix=normalizeColumns(HasilOperasi1, HasilMin, HasilMax);
    const HasilKedekatan = calculateSimilarityMatrix(data, dataUser); // <-- Dengan ini

    const HasilMin=minValuesPerColumn(HasilKedekatan); // Masukkan HasilKedekatan
    const HasilMax=maxValuesPerColumn(HasilKedekatan); // Masukkan HasilKedekatan
    const NormalisasiMatrix=normalizeColumns(HasilKedekatan, HasilMin, HasilMax);
    const NilaiUtility=calculateUtility(NormalisasiMatrix, checklistbobot);
    const HasilTotal=sumRowTotal(NilaiUtility);
    const HasilRank=rankProdi(HasilTotal, prodi);
    const top3Prodi = rankProdi(HasilTotal, prodi, 3);

    console.log('datauser : ', dataUser)
    console.log(data[0][0])  //# Output: Abses periodontal
    console.log(data[0][1])  //# Output: 80
    console.log(HasilKedekatan)
    console.log('HasilMinimal : ', HasilMin)
    console.log('HasilMaximal : ', HasilMax)
    console.log('NormalisasiMatrix', NormalisasiMatrix)
    console.log('NilaiUtility', NilaiUtility)
    console.log('Total', HasilTotal)
    console.log('Rank', HasilRank)
    console.log('Top 3 Program Studi:', top3Prodi);

    return top3Prodi;
}
