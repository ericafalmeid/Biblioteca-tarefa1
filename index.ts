interface IItemBiblioteca {
    id: number;
    titulo: string;
    anoPublicacao: number;
    getInfo(): string;
}

interface IEmprestavel {
    disponivel: boolean;
    emprestar(): boolean;
    devolver(): void;
}


abstract class ItemMidia implements IItemBiblioteca {

    private _id: number;
    private _titulo: string;
    private _anoPublicacao: number;

    constructor(id: number, titulo: string, anoPublicacao: number) {
        this._id = id;
        this._titulo = titulo;
        this._anoPublicacao = anoPublicacao;
    }

    // Getters públicos 
    public get id(): number {
        return this._id;
    }

    public get titulo(): string {
        return this._titulo;
    }

    public get anoPublicacao(): number {
        return this._anoPublicacao;
    }


    public abstract getInfo(): string;
}


class Livro extends ItemMidia implements IEmprestavel {
    private _autor: string;
    private _isbn: string;
    private _disponivel: boolean = true;

    constructor(id: number, titulo: string, anoPublicacao: number, autor: string, isbn: string) {
        super(id, titulo, anoPublicacao);
        this._autor = autor;
        this._isbn = isbn;
    }

    public get disponivel(): boolean {
        return this._disponivel;
    }

    public emprestar(): boolean {
        if (this._disponivel) {
            this._disponivel = false;
            return true;
        }
        return false;
    }

    public devolver(): void {
        this._disponivel = true;
    }

    public getInfo(): string {
        return `[Livro] ID: ${this.id} | Título: ${this.titulo} | Autor: ${this._autor} | ISBN: ${this._isbn} | Ano: ${this.anoPublicacao}`;
    }
}


class Revista extends ItemMidia {
    private _edicao: number;
    private _periodicidade: string;

    constructor(id: number, titulo: string, anoPublicacao: number, edicao: number, periodicidade: string) {
        super(id, titulo, anoPublicacao);
        this._edicao = edicao;
        this._periodicidade = periodicidade;
    }

    public getInfo(): string {
        return `[Revista] ID: ${this.id} | Título: ${this.titulo} | Edição: ${this._edicao} | Periodicidade: ${this._periodicidade} | Ano: ${this.anoPublicacao}`;
    }
}


class Biblioteca {
    private _itens: ItemMidia[] = [];

    public adicionarItem(item: ItemMidia): string {
        this._itens.push(item);
        return `Item "${item.titulo}" adicionado com sucesso.`;
    }

    public listarItens(): void {
        console.log("--- Catálogo da Biblioteca ---");
        this._itens.forEach(item => {
            console.log(item.getInfo());
        });
    }

    public buscarPorId(id: number): ItemMidia | undefined {
        return this._itens.find(item => item.id === id);
    }
}


const minhaBiblioteca = new Biblioteca();


const livro1 = new Livro(1, "Clean Code", 2008, "Robert C. Martin", "978-0132350884");
const livro2 = new Livro(2, "The Pragmatic Programmer", 1999, "Andrew Hunt", "978-0201616224");
const revista1 = new Revista(101, "National Geographic", 2023, 285, "Mensal");


console.log(minhaBiblioteca.adicionarItem(livro1));
console.log(minhaBiblioteca.adicionarItem(livro2));
console.log(minhaBiblioteca.adicionarItem(revista1));

console.log("");


minhaBiblioteca.listarItens();

console.log("");


console.log(`Tentando emprestar o livro: ${livro1.titulo}`);
if (livro1.emprestar()) {
    console.log("Empréstimo realizado com sucesso!");
} else {
    console.log("Livro não disponível.");
}

console.log(`Disponibilidade atual do livro ${livro1.titulo}: ${livro1.disponivel ? "Disponível" : "Emprestado"}`);

console.log("");


console.log(`Tentando emprestar o livro novamente: ${livro1.titulo}`);
if (livro1.emprestar()) {
    console.log("Empréstimo realizado com sucesso!");
} else {
    console.log("Falha: O livro já está emprestado.");
}
