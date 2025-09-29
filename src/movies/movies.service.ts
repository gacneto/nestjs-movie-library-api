import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Tag } from '../tags/entities/tag.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private readonly moviesRepository: Repository<Movie>,
    @InjectRepository(Tag)
    private readonly tagsRepository: Repository<Tag>,
  ) {}

  private async preloadTags(tagIds?: number[]): Promise<Tag[]> {
    if (!tagIds || tagIds.length === 0) {
      return [];
    }
    const tags = await this.tagsRepository.findBy({ id: In(tagIds) });
    if (tags.length !== tagIds.length) {
      throw new NotFoundException('Uma ou mais tags não foram encontradas.');
    }
    return tags;
  }

  async create(createMovieDto: CreateMovieDto): Promise<Movie> {
    const tags = await this.preloadTags(createMovieDto.tagIds);
    const movie = this.moviesRepository.create({
      ...createMovieDto,
      tags,
    });
    return this.moviesRepository.save(movie);
  }

  findAll(): Promise<Movie[]> {
    return this.moviesRepository.find({
      relations: ['tags'],
      order: { title: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Movie> {
    const movie = await this.moviesRepository.findOne({
      where: { id },
      relations: ['tags'],
    });
    if (!movie) {
      throw new NotFoundException(`Filme com ID #${id} não encontrado.`);
    }
    return movie;
  }

  async update(id: number, updateMovieDto: UpdateMovieDto): Promise<Movie> {
    const tags = await this.preloadTags(updateMovieDto.tagIds);
    const movie = await this.moviesRepository.preload({
      id,
      ...updateMovieDto,
      tags,
    });
    if (!movie) {
      throw new NotFoundException(`Filme com ID #${id} não encontrado.`);
    }
    return this.moviesRepository.save(movie);
  }

  async remove(id: number) {
    const movie = await this.findOne(id);
    await this.moviesRepository.remove(movie);
    return { message: `Filme com ID #${id} removido com sucesso.` };
  }
}
