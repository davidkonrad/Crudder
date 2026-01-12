<?php
/**
 * Crudder encrypt plugin
 * 
 * (c) 2024-  David Konrad, <davidkonrad at gmail com>
 * @license Licensed under the MIT License; see LICENSE
 *
 */

session_start();

define('TOKEN', session_id());
define('COUNTER', 'crudder_encrypt_counter');

trait Encrypt {
	
	public function Encrypt_GetToken() {
		$_SESSION[COUNTER] = 0;
		return array('token' => TOKEN);
	}

	public function Encrypt_Encrypt() {
		if (!isset($_POST) || count($_POST) === 0) return json_encode(array('error' => 'empty request'));

		$params = array();
		foreach($_POST as $key => $value) {
			switch($key) {
				case '__org__action':
					$params['__action'] = $value;
					break;
				case '__org__table':
					$params['__table'] = $value;
					break;
				case '__table':
				case '__action':
					break;
				default:
					$params[$key] = $value;
					break;
			}
		}
		$root = (!empty($_SERVER['HTTPS']) ? 'https' : 'http') . '://' . $_SERVER['HTTP_HOST'] . '/';
		$url = $root.ltrim($_SERVER['REQUEST_URI'],'/').'?'.http_build_query($params);

		$ch = curl_init();
		curl_setopt($ch, CURLOPT_URL, $url);
		curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
		curl_setopt($ch, CURLOPT_HTTPHEADER, array(
			'Accept: application/json, text/plain, application/crudder',
			'Content-Type: application/x-www-form-urlencoded'
		));
		$raw = curl_exec($ch);

		return $this->encrypt($raw);
	}

	private function getToken() {
		$_SESSION[COUNTER] = $_SESSION[COUNTER] + 1;
		return $_SESSION[COUNTER].'-'.TOKEN;
	}

/*
	private function encrypt($s) {
    $salt = openssl_random_pseudo_bytes(256);
    $iv = openssl_random_pseudo_bytes(16);
    //on PHP7 random_bytes() can be used instead of openssl_random_pseudo_bytes()
    //or PHP5x see https://github.com/paragonie/random_compat
    $iterations = 99;  
    $key = hash_pbkdf2('sha512', $this->getToken(), $salt, $iterations, 64);
    $encrypted_data = openssl_encrypt($s, 'aes-256-cbc', hex2bin($key), OPENSSL_RAW_DATA, $iv);
    $data = array('data' => base64_encode($encrypted_data), 'iv' => bin2hex($iv), 'salt' => bin2hex($salt));
    return json_encode($data);
	}
*/

	function encrypt($plaintext) {
		$iv = openssl_random_pseudo_bytes(openssl_cipher_iv_length('aes-256-cbc'));
		$key = hash('sha256', $this->getToken(), true);
		$encrypted_data = openssl_encrypt($plaintext, 'aes-256-cbc', $key, OPENSSL_RAW_DATA, $iv);
		$data = array('data' => base64_encode($encrypted_data), 'iv' => bin2hex($iv)); 
		return json_encode($data);
	}

}

?>
