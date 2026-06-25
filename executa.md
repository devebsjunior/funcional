docker network create kafka-net

docker run -d --name zookeeper -p 2181:2181 -e ZOOKEEPER_CLIENT_PORT=2181 confluentinc/cp-zookeeper:7.5.0

docker run -d --name kafka -p 9092:9092 -e KAFKA_BROKER_ID=1 -e KAFKA_ZOOKEEPER_CONNECT=zookeeper:2181 -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 confluentinc/cp-kafka:7.5.0PS 



C:\Users\edson.souza\funcional> docker ps
CONTAINER ID   IMAGE                             COMMAND                  CREATED          STATUS          PORTS                                         NAMES
e474e6f90227   confluentinc/cp-kafka:7.5.0       "/etc/confluent/dock…"   14 seconds ago   Up 13 seconds   0.0.0.0:9092->9092/tcp, [::]:9092->9092/tcp   kafka
8e048a25763d   confluentinc/cp-zookeeper:7.5.0   "/etc/confluent/dock…"   28 seconds ago   Up 27 seconds   0.0.0.0:2181->2181/tcp, [::]:2181->2181/tcp   zookeeper


docker exec -it kafka kafka-topics --create --topic orders_topico --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1


curl -X POST http://localhost:3000/orders/ -H "Content-Type: application/json" -d "{\"idOrdem\":1,\"userId\":10,\"status\":\"criada\",\"valor\":200}"


docker run -d --name mariadb -p 3306:3306 -e MYSQL_ROOT_PASSWORD=1234 -e MYSQL_DATABASE=kafka_db mariadb:10.5
{"message":"Ordem enviada","data":{"idOrdem":1,"userId":10,"status":"criada","valor":200}}

 curl -X POST http://localhost:3000/orders/ -H "Content-Type: application/json" -d "{\"idOrdem\":2,\"userId\":99,\"status\":\"criada\",\"valor\":350}"
{"message":"Ordem enviada","data":{"idOrdem":2,"userId":99,"status":"criada","valor":350}}


Reading table information for completion of table and column names
You can turn off this feature to get a quicker startup with -A

Database changed
MariaDB [kafka_db]> select * from ordens;
+----+---------+--------+--------+
| id | user_id | status | valor  |
+----+---------+--------+--------+
|  2 |      99 | criada | 350.00 |


npm install pg2

npm install -D @types/pg

========


 CREATE TABLE cursos (  id_curso SERIAL PRIMARY KEY,  titulo TEXT,   descricao TEXT,  temas TEXT[], imagem_url TEXT);




