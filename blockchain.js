import crypto from 'crypto';

class Block {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        
        // Proof-of-Work (PoW) uchung qo'shimcha o'zgaruvchi
        this.nonce = 0; 
        
        // SHA-256 orqali dastlabki hash hisoblanadi
        this.hash = this.calculateHash();
    }

    // SHA-256 Xesh hisoblash funksiyasi
    calculateHash() {
        return crypto.createHash('sha256')
            .update(this.index + this.previousHash + this.timestamp + JSON.stringify(this.data) + this.nonce)
            .digest('hex');
    }

    // Oddiy Mining mexanizmi (Proof-of-Work)
    mineBlock(difficulty) {
        // Parol boshlanishi ma'lum miqdordagi 0 lar bilan kelmaguncha qayta heshelaymiz
        while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join("0")) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        console.log(`Blok [${this.index}] qazib olindi (Mined): ${this.hash}`);
    }
}

class Blockchain {
    constructor() {
        // Bloklar massivi (zanjir)
        this.chain = [this.createGenesisBlock()];
        // Mining qiyinchilik darajasi (qancha yuqori bo'lsa server shuncha uzoq hisoblaydi)
        this.difficulty = 4; 
    }

    // Genesis blokni yaratish
    createGenesisBlock() {
        return new Block(0, new Date().toISOString(), "Genezis Blok (Boshlang'ich blok)", "0");
    }

    // Eng oxirgi qo'shilgan blokni topish
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // Yangi blok qo'shish funksiyasi
    addBlock(newBlock) {
        // Yangi blokni oldingi blok xesh bilan bog'lash (Zanjirlash)
        newBlock.previousHash = this.getLatestBlock().hash;
        
        // Yangi blokni minnga yuboramiz (Proof-of-Work)
        newBlock.mineBlock(this.difficulty);
        
        // Blok topilgach asosiy zanjirga biriktiramiz
        this.chain.push(newBlock);
    }

    // Zanjir validatsiyasi: hamma bog'lamlar mustahkammi?
    isChainValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            // 1. Tranzaksiya o'zgartirilganligini hisoblash orqali tekshiramiz
            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            // 2. "Zanjir-bog'lanish" (Previous Hash) uzilmaganini tekshiramiz
            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true; // Agar hammasi to'g'ri bo'lsa zanjir ishonchli!
    }
}

// =============================
// TEST QILISH JARAYONI (Konsol uchun dastur)
// =============================

let myBlockchain = new Blockchain();

console.log("Qazib olish boshlandi: 1-Blok...");
myBlockchain.addBlock(new Block(1, new Date().toISOString(), { foydalanuvchi: "Ali", amount: 100 }));

console.log("Qazib olish boshlandi: 2-Blok...");
myBlockchain.addBlock(new Block(2, new Date().toISOString(), { foydalanuvchi: "Vali", amount: 50 }));

// Zanjir buzilgan yoki tuzukligini ko'rish
console.log("\n=================================");
console.log("Zanjir to'g'rimi? (Validmi?) -> " + myBlockchain.isChainValid());

// Bloklar ro'yxatini to'liq chiqarish
console.log("\nBlockchain ro'yxati (To'liq axborot):");
console.log(JSON.stringify(myBlockchain.chain, null, 4));

// Ma'lumot o'zgarsa Zanjir darz ketishini tekshiramiz (Hacker simulyatsiyasi)
console.log("\n[!] Diqqat! Hacker aralashuvi kuzatildi. 1-blokdagi mablag'ni o'zlashtirish...");
myBlockchain.chain[1].data = { foydalanuvchi: "Ali (Hacked)", amount: 50000 };

// Tekshiramiz
console.log("Hacker aralashuvidan so'ng zanjir to'g'rimi? -> " + myBlockchain.isChainValid());
