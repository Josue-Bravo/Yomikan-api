import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/User.entity';
import { CreateUserDto } from './dto/Create-User.dto';
import { UpdateUserDto } from './dto/Update-User.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly UserRepository: Repository<User>
    ) { }

    findAll() {
        return this.UserRepository.find()
    }

    async findOne(id: number) {
        const user = await this.UserRepository.findOne({ where: { id } })

        if (!user) {
            throw new NotFoundException("Usuario não encontrado.")
        }

        return user
    }

    async create(dto: CreateUserDto) {
        try {

            const hashedPassword = await bcrypt.hash(
                dto.password,
                10
            );

            const user = this.UserRepository.create({
                ...dto,
                password: hashedPassword
            });

            await this.UserRepository.save(user)

            return {
                message: 'Usuário criado com sucesso',
                data: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            }
        } catch (error) {
            throw new BadRequestException("Email já cadastrado.")
        }
    }

    async update(id: number, dto: UpdateUserDto) {
        const user = await this.findOne(id)

        Object.assign(user, dto)

        await this.UserRepository.save(user)

        return {
            message: 'Usuário atualizado com sucesso',
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }

    async delete(id: number) {
        const user = await this.findOne(id)
        await this.UserRepository.remove(user)
    }

    async findByEmail(email: string) {
        const user = await this.UserRepository.findOne({
            where: { email: email }
        })

        return user
    }
}
