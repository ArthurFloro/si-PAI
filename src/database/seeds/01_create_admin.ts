import type { Knex } from "knex";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

export async function seed(knex: Knex): Promise<void> {
    // Verifica se o usuário admin já existe
    const adminExists = await knex('users').where('name', 'admin').first();
    
    if (!adminExists) {
        const hashedPassword = await bcrypt.hash("admin123", 8);
        
        await knex("users").insert([
            { 
                id: crypto.randomUUID(), 
                name: "admin", 
                password: hashedPassword,
                role: "admin",
            }
        ]);
        
        console.log("Usuário admin criado com sucesso!");
    } else {
        console.log("Usuário admin já existe. Nenhuma ação necessária.");
    }
}
