<?php 

class DataBase{
	private $link;
	private $config = [
		'host'=>'localhost',
		'db_name'=>'adminam0_ivolga',
		'username'=>'adminam0_ivolga',
		'password'=>'UGU7*RmG',
		'charset'=>'utf8mb4'
	];
	
	public function __construct(){
		$this->connect();
	}

	private function connect(){
		$dsn='mysql:host='.$this->config["host"].';dbname='.$this->config["db_name"].';charset='.$this->config["charset"];
		$this->link = new PDO($dsn, $this->config["username"], $this->config["password"]);
		return $this;
	}

	public function execute($sql){
		$sth = $this->link->prepare($sql);
		return $sth->execute();
	}

	public function query($sql){
		$sth = $this->link->prepare($sql);
		$sth->execute();

		$result = $sth->fetchAll(PDO::FETCH_ASSOC);
		if ($result === false) {
			return [];
		}
		return $result;
	}
}

?>