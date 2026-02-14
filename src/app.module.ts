import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { CarsModule } from "./cars/cars.module";
// import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    CarsModule,
    // TypeOrmModule.forRoot({
    //   type: "postgres",
    //   host: "localhost",
    //   port: 5432,
    //   username: "postgres",
    //   password: "1221",
    //   database: process.env.DB_NAME,
    //   synchronize: true,
    //   autoLoadEntities: true,
    // }),
  ],
})
export class AppModule {}
