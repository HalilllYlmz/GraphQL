import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { PrismaClient } from "@prisma/client";

/** @type {import('@prisma/client').PrismaClient} */
const prisma = new PrismaClient();

const typeDefs = `#graphql
    type Author {
        id: Int
        name: String
        books: [Book]
    }

    type Book {
        id: Int
        title: String
        author: Author
    }

    type Query {
        books: [Book]
        authors: [Author]
    }

    type Mutation {
        addAuthor(name: String): Author
        addBook(title: String, authorId: Int!): Book
    }
`

const resolvers = {
    Query: {
        books: async () => await prisma.book.findMany(),
        authors: async () => await prisma.author.findMany(),
    },
    Mutation: {
        addAuthor: async (_, args) => {
            return await prisma.author.create({
                data: { name: args.name }
            });
        },
        addBook: async (_, args) => {
            return await prisma.book.create({
                data: {
                    title: args.title,
                    authorId: args.authorId // Yazarı ID ile bağlıyoruz
                }
            });
        }
    },

    // 🔥 İŞTE BÜYÜ BURADA! (Zincirleme Resolver)
    // Bu kısım SADECE kullanıcı sorguda "author" isterse çalışır.
    Book: {
        author: async (parent) => {
            // parent: O anki kitap verisidir (içinde authorId var)
            return await prisma.author.findUnique({
                where: { id: parent.authorId }
            });
        }
    },
    // Bu kısım SADECE kullanıcı sorguda "books" isterse çalışır.
    Author: {
        books: async (parent) => {
            // parent: O anki yazar verisidir (içinde id var)
            return await prisma.book.findMany({
                where: { authorId: parent.id }
            });
        }
    }
};

const server = new ApolloServer({ typeDefs, resolvers });

const startServer = async () => {
    const { url } = await startStandaloneServer(server, {
        listen: { port: 4000 },
    });
    console.log("🚀 TS Sunucu Hazır: ", url);
}

startServer();